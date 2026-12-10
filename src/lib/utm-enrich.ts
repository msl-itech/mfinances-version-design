/**
 * UTM enrichment + lead source tracking.
 *
 * - `withUtm(lead)` : ajoute utm_source / utm_medium / utm_campaign au payload Odoo
 *   à partir de l'URL courante, du localStorage (première visite) ou du referrer.
 * - `trackLeadSource(...)` : envoie l'événement à la table `lead_sources` du hub Supabase
 *   (fire-and-forget, ne bloque jamais l'UX).
 * - `buildUtmQuery(base)` : construit une URL avec les UTM en query string
 *   (utile pour les CTA sortants type Odoo Appointment).
 */

// ── Hub Supabase (analytics inter-projets, distinct du projet mfinances) ──
const SUPABASE_URL = "https://eetzfukyetyfnsoxspxp.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVldHpmdWt5ZXR5Zm5zb3hzcHhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5MDI5NDksImV4cCI6MjA5NjQ3ODk0OX0.1XbsIHcUqsTx0ak3wRTBR-ei1mXoOaCztKp-u14ry0o";
const SITE_DOMAIN = "mfinances.be";

const UTM_STORAGE_KEY = "mf_utm";

export interface UtmData {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
}

/** Provenance complète : les trois champs envoyés à Odoo + utm_content (gardé dans la description). */
export interface Attribution extends UtmData {
  utm_content: string;
}

/** Durée de validité des UTM mémorisés : au-delà, la visite est attribuée à sa source réelle. */
export const UTM_TTL_DAYS = 90;
const UTM_TTL_MS = UTM_TTL_DAYS * 24 * 60 * 60 * 1000;

type StoredUtm = Partial<Attribution> & { saved_at?: string };

function readStoredUtm(): Partial<Attribution> {
  try {
    const raw = localStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const { saved_at, ...utm } = (JSON.parse(raw) ?? {}) as StoredUtm;
    const savedAt = saved_at ? Date.parse(saved_at) : NaN;
    // Sans date (écrites avant l'ajout de la date) ou trop anciennes : ignorées et effacées.
    if (Number.isNaN(savedAt) || Date.now() - savedAt > UTM_TTL_MS) {
      localStorage.removeItem(UTM_STORAGE_KEY);
      return {};
    }
    return utm;
  } catch {
    return {};
  }
}

function persistUtm(utm: Partial<Attribution>): void {
  try {
    const stored: StoredUtm = { ...utm, saved_at: new Date().toISOString() };
    localStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    /* ignore */
  }
}

/** Site d'origine mémorisé à l'arrivée (sessionStorage) : survit à un rechargement de page. */
function sessionReferrerHost(): string {
  try {
    const ref = sessionStorage.getItem("mf_referrer") || document.referrer;
    if (!ref) return "";
    const host = new URL(ref).hostname.replace(/^www\./, "");
    return host.includes(SITE_DOMAIN) || host === window.location.hostname ? "" : host;
  } catch {
    return "";
  }
}

/**
 * Résout la provenance effective :
 *   1. UTM de l'adresse courante : ils REMPLACENT le jeu mémorisé en entier
 *      (jamais de mélange entre la source d'une campagne et le contenu d'une autre).
 *   2. UTM mémorisés (localStorage `mf_utm`) : valables sur toutes les pages suivantes,
 *      pendant UTM_TTL_DAYS jours à partir de leur écriture.
 *   3. Site d'origine de la session, sinon « direct ».
 */
export function resolveAttribution(): Attribution {
  if (typeof window === "undefined") {
    return { utm_source: "direct", utm_medium: "none", utm_campaign: "", utm_content: "" };
  }

  const params = new URLSearchParams(window.location.search);
  const fromUrl: Partial<Attribution> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const) {
    const value = params.get(key)?.trim().slice(0, 120);
    if (value) fromUrl[key] = value;
  }
  // utm_content seul (ex. lien interne) ne compte pas comme une nouvelle arrivée.
  if (fromUrl.utm_source || fromUrl.utm_medium || fromUrl.utm_campaign) persistUtm(fromUrl);

  const stored = readStoredUtm();
  let utm_source = stored.utm_source;
  let utm_medium = stored.utm_medium;

  if (!utm_source) {
    const host = sessionReferrerHost();
    utm_source = host || "direct";
    if (host) utm_medium = utm_medium || "referral";
  }

  return {
    utm_source,
    utm_medium: utm_medium || (utm_source === "direct" ? "none" : "referral"),
    utm_campaign: stored.utm_campaign || "",
    utm_content: stored.utm_content || "",
  };
}

/** Les trois champs transmis tels quels à Odoo (source, moyen, campagne). */
export function resolveUtm(): UtmData {
  const { utm_source, utm_medium, utm_campaign } = resolveAttribution();
  return { utm_source, utm_medium, utm_campaign };
}

/** Ajoute les 3 champs UTM au payload d'un lead Odoo. */
// ── Provenance du lead : page d'entrée, page de conversion, référent ─────
// La page d'entrée et le référent sont mémorisés une fois par session (sessionStorage).

const LANDING_KEY = "mf_landing_page";
const REFERRER_KEY = "mf_referrer";

/** À appeler au démarrage du site : mémorise la page d'entrée et le site d'origine de la session. */
export function recordLandingPage(): void {
  try {
    if (typeof window === "undefined" || sessionStorage.getItem(LANDING_KEY)) return;
    sessionStorage.setItem(LANDING_KEY, window.location.pathname + window.location.search);
    let referrer = "";
    try {
      const ref = document.referrer ? new URL(document.referrer) : null;
      if (ref && ref.hostname !== window.location.hostname) referrer = ref.origin + ref.pathname;
    } catch {
      referrer = "";
    }
    sessionStorage.setItem(REFERRER_KEY, referrer);
  } catch {
    /* stockage indisponible : la provenance restera partielle */
  }
}

export interface LeadProvenance {
  landing_page: string;
  conversion_page: string;
  referrer: string;
}

export function getProvenance(): LeadProvenance {
  let landing = "";
  let referrer = "";
  try {
    landing = sessionStorage.getItem(LANDING_KEY) || "";
    referrer = sessionStorage.getItem(REFERRER_KEY) || "";
  } catch {
    /* ignoré */
  }
  const conversion = typeof window !== "undefined" ? window.location.pathname : "";
  return { landing_page: landing || conversion, conversion_page: conversion, referrer: referrer || "direct" };
}

/**
 * Ajoute au lead Odoo les UTM et un bloc « Provenance » dans la description.
 * La provenance est écrite dans la description (champ texte déjà transmis à Odoo)
 * plutôt que dans de nouveaux champs, pour ne pas dépendre du format accepté par l'API Odoo.
 */
export function withUtm<T extends Record<string, unknown>>(lead: T, defaultContent = ""): T & UtmData {
  const { utm_content: visitorContent, ...utm } = resolveAttribution();
  // Valeur locale à cette demande : ne modifie jamais les UTM d'arrivée mémorisés.
  const utm_content = visitorContent.trim() || defaultContent;
  const p = getProvenance();
  const block =
    "Provenance du contact\n" +
    `- Page d'entrée : ${p.landing_page}\n` +
    `- Page de conversion : ${p.conversion_page}\n` +
    `- Référent : ${p.referrer}\n` +
    `- UTM : ${utm.utm_source || "-"} / ${utm.utm_medium || "-"} / ${utm.utm_campaign || "-"}\n` +
    `- Contenu (utm_content) : ${utm_content || "-"}`;
  const existing = typeof lead.description === "string" ? lead.description : "";
  return { ...lead, ...utm, description: existing ? `${existing}\n\n${block}` : block };
}

/** Construit une URL avec les UTM en query string (CTA sortants). */
export function buildUtmQuery(baseUrl: string): string {
  const utm = resolveUtm();
  try {
    const url = new URL(baseUrl);
    if (utm.utm_source) url.searchParams.set("utm_source", utm.utm_source);
    if (utm.utm_medium) url.searchParams.set("utm_medium", utm.utm_medium);
    if (utm.utm_campaign) url.searchParams.set("utm_campaign", utm.utm_campaign);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

// ── trackLeadSource ─────────────────────────────────────────────────────
export interface TrackLeadInput {
  email_from: string;
  name?: string;
  form_name: string;
  [key: string]: unknown;
}

export function trackLeadSource(input: TrackLeadInput): void {
  const utm = resolveUtm();
  const payload = {
    contact_email: input.email_from,
    contact_name: input.name || null,
    form_name: input.form_name,
    site_domain: SITE_DOMAIN,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
  };
  const provenance = getProvenance();

  const send = (body: Record<string, unknown>) =>
    fetch(`${SUPABASE_URL}/rest/v1/lead_sources`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(body),
      keepalive: true,
    });

  // Fire-and-forget — ne bloque jamais la soumission du formulaire.
  // Si les colonnes de provenance n'existent pas encore en base (migration non appliquée),
  // on renvoie la ligne sans elles pour ne perdre aucun lead.
  try {
    send({ ...payload, ...provenance })
      .then((res) => (res.ok ? res : send(payload)))
      .catch((err) => {
      console.debug("[trackLeadSource] non-blocking error:", err);
    });
  } catch (err) {
    console.debug("[trackLeadSource] fatal:", err);
  }
}

// ── trackPageView ──────────────────────────────────────────────────────
// Fire-and-forget : envoie chaque page vue avec attribution source.
// Appelé par trackPageVisit() dans visitor-tracker.ts à chaque route change.

let _lastTrackedPath = "";

export function trackPageView(path: string): void {
  // Déduplique les doubles appels sur la même page (React StrictMode, etc.)
  if (path === _lastTrackedPath) return;
  _lastTrackedPath = path;

  const utm = resolveUtm();
  const payload = {
    site_domain: SITE_DOMAIN,
    page_path: path,
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
    referrer: typeof document !== "undefined" ? document.referrer || null : null,
  };

  try {
    fetch(`${SUPABASE_URL}/rest/v1/page_views`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

// ── trackEvent ─────────────────────────────────────────────────────────
// Fire-and-forget : envoie un événement nommé vers la table `custom_events`.
// Utilisation : trackEvent('org_bridge_click_about')

export function trackEvent(eventName: string): void {
  const utm = resolveUtm();
  const payload = {
    site_domain: SITE_DOMAIN,
    event_name: eventName,
    page_path: typeof window !== "undefined" ? window.location.pathname : "",
    utm_source: utm.utm_source,
    utm_medium: utm.utm_medium,
    utm_campaign: utm.utm_campaign,
  };

  try {
    fetch(`${SUPABASE_URL}/rest/v1/custom_events`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

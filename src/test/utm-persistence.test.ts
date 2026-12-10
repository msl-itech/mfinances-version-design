import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveAttribution, resolveUtm, withUtm } from "@/lib/utm-enrich";

function goTo(url: string) {
  window.history.pushState({}, "", url);
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  goTo("/");
});

afterEach(() => {
  vi.useRealTimers();
});

const DAY = 24 * 60 * 60 * 1000;
const TAGGED = "/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3";

describe("validité des UTM mémorisés (90 jours)", () => {
  it("enregistre la date d'écriture avec les valeurs", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T10:00:00Z"));
    goTo(TAGGED);
    resolveAttribution();
    expect(JSON.parse(localStorage.getItem("mf_utm")!).saved_at).toBe("2026-12-10T10:00:00.000Z");
  });

  it("garde les valeurs jusqu'au 90e jour", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T10:00:00Z"));
    goTo(TAGGED);
    resolveAttribution();
    goTo("/");
    vi.setSystemTime(Date.now() + 90 * DAY);
    expect(resolveAttribution()).toMatchObject({ utm_source: "linkedin", utm_campaign: "fin-annee" });
  });

  it("au-delà de 90 jours, ignore les valeurs et attribue la visite à sa source réelle", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T10:00:00Z"));
    goTo(TAGGED);
    resolveAttribution();
    goTo("/");
    vi.setSystemTime(Date.now() + 90 * DAY + 1000);
    expect(resolveAttribution()).toEqual({ utm_source: "direct", utm_medium: "none", utm_campaign: "", utm_content: "" });
    expect(localStorage.getItem("mf_utm")).toBeNull();

    sessionStorage.setItem("mf_referrer", "https://www.google.com/");
    expect(resolveUtm()).toEqual({ utm_source: "google.com", utm_medium: "referral", utm_campaign: "" });
  });

  it("une nouvelle arrivée balisée relance le délai de 90 jours", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-10T10:00:00Z"));
    goTo(TAGGED);
    resolveAttribution();
    vi.setSystemTime(Date.now() + 80 * DAY);
    goTo("/?utm_source=google&utm_medium=cpc");
    resolveAttribution();
    goTo("/");
    vi.setSystemTime(Date.now() + 80 * DAY);
    expect(resolveAttribution()).toMatchObject({ utm_source: "google", utm_medium: "cpc" });
  });

  it("des valeurs sans date sont ignorées et effacées dès la première visite", () => {
    localStorage.setItem("mf_utm", JSON.stringify({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" }));
    expect(resolveAttribution()).toEqual({ utm_source: "direct", utm_medium: "none", utm_campaign: "", utm_content: "" });
    expect(localStorage.getItem("mf_utm")).toBeNull();
  });

  it("une date illisible est traitée comme une absence de date", () => {
    localStorage.setItem("mf_utm", JSON.stringify({ utm_source: "linkedin", saved_at: "hier" }));
    expect(resolveAttribution().utm_source).toBe("direct");
    expect(localStorage.getItem("mf_utm")).toBeNull();
  });
});

describe("provenance du visiteur", () => {
  it.each([
    ["/contact/", "formulaire"],
    ["/diagnostic/", "diagnostic"],
  ])("pose %s : %s uniquement pour la demande quand utm_content est vide", (path, content) => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee");
    resolveAttribution();
    goTo(path);
    const stored = localStorage.getItem("mf_utm");
    const lead = withUtm({ name: "Test", description: "Demande" }, content);
    expect(lead).toMatchObject({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" });
    expect(lead.description).toContain(`Contenu (utm_content) : ${content}`);
    expect(lead).not.toHaveProperty("utm_content");
    expect(localStorage.getItem("mf_utm")).toBe(stored);
    expect(resolveAttribution().utm_content).toBe("");
  });

  it.each(["formulaire", "diagnostic"])("conserve le contenu d'arrivée plutôt que %s quand il existe", (content) => {
    goTo(TAGGED);
    resolveAttribution();
    goTo("/contact/");
    const lead = withUtm({ name: "Test", description: "Demande" }, content);
    expect(lead.description).toContain("Contenu (utm_content) : post-3");
    expect(lead).toMatchObject({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" });
    expect(resolveAttribution().utm_content).toBe("post-3");
  });

  it("garde les quatre UTM après navigation interne", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3");
    resolveAttribution();
    goTo("/tarifs/");
    goTo("/contact/");
    expect(resolveAttribution()).toEqual({
      utm_source: "linkedin",
      utm_medium: "social",
      utm_campaign: "fin-annee",
      utm_content: "post-3",
    });
  });

  it("une nouvelle arrivée balisée remplace tout l'ancien jeu, sans mélange", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3");
    resolveAttribution();
    goTo("/?utm_source=google&utm_medium=cpc");
    expect(resolveAttribution()).toEqual({ utm_source: "google", utm_medium: "cpc", utm_campaign: "", utm_content: "" });
  });

  it("un utm_content seul ne remplace pas la provenance mémorisée", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_content=post-3");
    resolveAttribution();
    goTo("/tarifs/?utm_content=article");
    expect(resolveAttribution()).toMatchObject({ utm_source: "linkedin", utm_content: "post-3" });
  });

  it("sans UTM, retient le site d'origine de la session", () => {
    sessionStorage.setItem("mf_referrer", "https://www.google.com/");
    expect(resolveUtm()).toEqual({ utm_source: "google.com", utm_medium: "referral", utm_campaign: "" });
  });

  it("envoie trois champs à Odoo et écrit utm_content dans la description", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3");
    const lead = withUtm({ name: "Test", description: "Demande" });
    expect(lead).toMatchObject({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" });
    expect(lead).not.toHaveProperty("utm_content");
    expect(lead.description).toContain("Contenu (utm_content) : post-3");
  });
});

// Logique pure de la vérification des liens (testée dans src/test/link-check-core.test.ts).

export const SITE_ORIGIN = 'https://mfinances.be'

/** Liens externes essentiels vérifiés même s'ils n'apparaissent pas dans le HTML. */
export const CRITICAL_EXTERNAL_LINKS = [
  'https://odoo.mfinances.be/appointment/11',
]

/** Hôtes qui bloquent les robots (999/403/429) : on ne les signale que s'ils sont introuvables (404/410) ou injoignables. */
const BOT_HOSTILE = /(^|\.)(linkedin\.com|facebook\.com|instagram\.com|tiktok\.com|youtube\.com|x\.com|twitter\.com)$/i

/** Hôtes qui répondent faussement 404/503 aux serveurs : on ne les signale que s'ils sont injoignables. */
const LENIENT = /(^|\.)(google\.com|odoo\.com)$/i

export function extractSitemapUrls(xml: string): string[] {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1])
}

/** Extrait les liens <a href> d'une page, normalisés en URL absolue, sans ancre. */
export function extractLinks(html: string, pageUrl: string): string[] {
  const out = new Set<string>()
  for (const m of html.matchAll(/<a\b[^>]*?\shref\s*=\s*["']([^"']+)["']/gi)) {
    const raw = m[1].trim().replace(/&amp;/g, '&')
    if (!raw || raw.startsWith('#') || /^(mailto|tel|javascript|data):/i.test(raw)) continue
    try {
      const u = new URL(raw, pageUrl)
      if (!/^https?:$/.test(u.protocol)) continue
      u.hash = ''
      out.add(u.toString())
    } catch { /* lien mal formé ignoré */ }
  }
  return [...out]
}

export function isInternal(url: string): boolean {
  try { return new URL(url).hostname.replace(/^www\./, '') === 'mfinances.be' } catch { return false }
}

/** status 0 = injoignable (erreur réseau / délai). */
export function isBroken(url: string, status: number): boolean {
  if (status >= 200 && status < 400) return false
  let host = ''
  try { host = new URL(url).hostname } catch { return true }
  if (!isInternal(url) && LENIENT.test(host) && !/(^|\.)mfinances\.be$/.test(host)) return status === 0
  if (!isInternal(url) && BOT_HOSTILE.test(host)) return status === 404 || status === 410
  if (!isInternal(url) && (status === 403 || status === 429 || status === 405)) return false
  return true
}

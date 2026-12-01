// Vérification de nuit de tous les liens de mfinances.be.
// Appelée uniquement par la tâche planifiée (pg_cron) avec l'en-tête x-cron-secret (vault).
// Lit le plan du site, ouvre chaque page, teste chaque lien trouvé + les liens essentiels,
// enregistre le résultat dans link_check_runs et envoie un courriel s'il y a un lien cassé.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import {
  SITE_ORIGIN, CRITICAL_EXTERNAL_LINKS, extractSitemapUrls, extractLinks, isBroken,
} from '../_shared/link-check-core.ts'

const UA = 'Mozilla/5.0 (compatible; MFinancesLinkCheck/1.0; +https://mfinances.be)'

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

async function fetchStatus(url: string): Promise<number> {
  for (const method of ['HEAD', 'GET']) {
    try {
      const res = await fetch(url, { method, redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15_000) })
      await res.body?.cancel()
      if (method === 'HEAD' && (res.status === 405 || res.status === 403 || res.status >= 500)) continue
      return res.status
    } catch { if (method === 'GET') return 0 }
  }
  return 0
}

async function pool<T>(items: T[], size: number, fn: (t: T) => Promise<void>) {
  let i = 0
  await Promise.all(Array.from({ length: size }, async () => { while (i < items.length) await fn(items[i++]) }))
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { data: ok } = await supabase.rpc('verify_link_check_secret', { candidate: req.headers.get('x-cron-secret') })
  if (ok !== true) return json({ error: 'Non autorisé' }, 401)

  const sitemapRes = await fetch(`${SITE_ORIGIN}/sitemap.xml`, { headers: { 'User-Agent': UA } })
  const pages = sitemapRes.ok ? extractSitemapUrls(await sitemapRes.text()) : []

  // lien -> pages où il apparaît
  const foundOn = new Map<string, Set<string>>()
  const add = (link: string, page: string) => { if (!foundOn.has(link)) foundOn.set(link, new Set()); foundOn.get(link)!.add(page) }
  const statuses = new Map<string, number>()

  await pool(pages, 4, async (page) => {
    try {
      const res = await fetch(page, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20_000) })
      statuses.set(page, res.status)
      if (!res.ok) { add(page, 'plan du site'); return }
      for (const link of extractLinks(await res.text(), page)) add(link, page)
    } catch { statuses.set(page, 0); add(page, 'plan du site') }
  })
  for (const l of CRITICAL_EXTERNAL_LINKS) add(l, 'liste des liens essentiels')
  if (!sitemapRes.ok) add(`${SITE_ORIGIN}/sitemap.xml`, 'plan du site')

  const toCheck = [...foundOn.keys()].filter((l) => !statuses.has(l))
  await pool(toCheck, 6, async (l) => { statuses.set(l, await fetchStatus(l)) })
  if (!sitemapRes.ok) statuses.set(`${SITE_ORIGIN}/sitemap.xml`, sitemapRes.status)

  const broken = [...foundOn.entries()]
    .filter(([l]) => isBroken(l, statuses.get(l) ?? 0))
    .map(([url, on]) => ({ url, status: statuses.get(url) ?? 0, pages: [...on].slice(0, 5) }))

  await supabase.from('link_check_runs').insert({ pages_checked: pages.length, links_checked: foundOn.size, broken })

  if (broken.length > 0) {
    const day = new Date().toISOString().slice(0, 10)
    const { error } = await supabase.functions.invoke('send-transactional-email', {
      body: { templateName: 'broken-links-alert', idempotencyKey: `broken-links-${day}`, templateData: { broken, pagesChecked: pages.length } },
    })
    if (error) console.error('Envoi alerte liens cassés échoué', error)
  }
  return json({ pages: pages.length, links: foundOn.size, broken })
})

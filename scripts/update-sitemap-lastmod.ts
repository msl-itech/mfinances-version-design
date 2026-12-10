/**
 * Met à jour les dates `lastmod` des pages fixes du sitemap à partir de l'historique git :
 * la date retenue est celle du dernier commit qui a changé le contenu de la page
 * (texte, liens, titres, descriptions, textes alternatifs), pas sa mise en forme.
 * Une date ne recule jamais. Les articles gardent leur date éditoriale (`dateModified`) :
 * le script refuse de continuer si le texte d'un article a changé sans que sa date ait avancé.
 *
 * Usage : bun scripts/update-sitemap-lastmod.ts
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { articleFingerprint, contentKey, pageFingerprint, pageSources, routeFiles, type PageSource } from "./sitemap-freshness";
import { sitemapPages } from "../src/data/sitemap-pages";
import { blogArticles } from "../src/data/blog-data";
import { articleContent } from "../src/data/blog-articles-content";
import { articleGeoFaqs } from "../src/data/article-geo-faqs";

const ROOT = resolve(__dirname, "..");
const PAGES_FILE = resolve(ROOT, "src/data/sitemap-pages.ts");
const PRINTS_FILE = resolve(ROOT, "src/data/sitemap-fingerprints.json");
const git = (...args: string[]) => {
  try {
    return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    return "";
  }
};
const today = new Date().toISOString().slice(0, 10);

/** Date du dernier commit qui a changé le contenu de cette source (aujourd'hui si le changement n'est pas encore enregistré). */
function lastContentChange(source: PageSource): string | undefined {
  const current = contentKey(readFileSync(resolve(ROOT, source.file), "utf8"), source);
  const commits = git("log", "--date=short", "--format=%H %ad", "--", source.file).trim().split("\n").filter(Boolean);
  if (!commits.length) return undefined;
  const at = (rev: string) => contentKey(git("show", `${rev}:${source.file}`), source);
  if (at(commits[0].split(" ")[0]) !== current) return today;
  for (const line of commits) {
    const [sha, date] = line.split(" ");
    if (at(`${sha}^`) !== current) return date;
  }
  return undefined;
}

const routes = routeFiles();
const stored = existsSync(PRINTS_FILE) ? JSON.parse(readFileSync(PRINTS_FILE, "utf8")) : { pages: {}, articles: {} };
let pagesSource = readFileSync(PAGES_FILE, "utf8");
const pagePrints: Record<string, string> = {};
const updated: string[] = [];

for (const page of sitemapPages) {
  const print = pageFingerprint(page.path, routes);
  pagePrints[page.path] = print;
  if (stored.pages?.[page.path] === print) continue;
  const derived = pageSources(page.path, routes).map(lastContentChange).filter(Boolean).sort().pop();
  if (derived && (!page.lastmod || derived > page.lastmod)) {
    const line = new RegExp(`(\\{ path: "${page.path.replace(/[/.]/g, "\\$&")}", lastmod: ")[^"]*(")`);
    if (!line.test(pagesSource)) throw new Error(`Ligne introuvable pour ${page.path} dans sitemap-pages.ts`);
    pagesSource = pagesSource.replace(line, `$1${derived}$2`);
    updated.push(`${page.path}  ${page.lastmod ?? "(aucune)"} -> ${derived}`);
  }
}

const articlePrints: Record<string, { hash: string; lastmod: string }> = {};
const stale: string[] = [];
for (const a of blogArticles.filter((x) => x.published)) {
  const print = articleFingerprint(a, articleContent[a.slug], articleGeoFaqs[a.slug]);
  const lastmod = [a.dateModified, a.date].filter(Boolean).map((d) => d!.slice(0, 10)).sort().pop()!;
  const before = stored.articles?.[a.slug];
  if (before && before.hash !== print && before.lastmod >= lastmod) stale.push(a.slug);
  articlePrints[a.slug] = { hash: print, lastmod };
}
if (stale.length) {
  console.error(`Le texte de ces articles a changé sans nouvelle date. Mets leur dateModified à ${today} puis relance :\n- ${stale.join("\n- ")}`);
  process.exit(1);
}

writeFileSync(PAGES_FILE, pagesSource);
writeFileSync(PRINTS_FILE, JSON.stringify({ pages: pagePrints, articles: articlePrints }, null, 2) + "\n");
console.log(updated.length ? `Dates mises à jour (${updated.length}) :\n${updated.join("\n")}` : "Aucune date de page à changer.");

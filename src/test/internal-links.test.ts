import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { blogArticles, blogCategories } from "@/data/blog-data";
import { articleContent } from "@/data/blog-articles-content";

// Bloque tout lien interne écrit dans le code qui mène à une page inexistante.
const app = readFileSync("src/App.tsx", "utf8").replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
const routes = [...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]).filter((p) => p !== "*");
const toRegex = (p: string) => new RegExp("^" + p.replace(/:[^/]+/g, "[^/]+") + "$");
const routeRes = routes.map(toRegex);
const cats = new Set(blogCategories.map((c) => c.slug));
const arts = new Set(blogArticles.map((a) => `${a.categorySlug}/${a.slug}`));

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === "test" || f === "integrations" ? [] : files(p);
    return /\.(tsx?|ts)$/.test(f) ? [p] : [];
  });
}

function exists(path: string): boolean {
  const clean = path.split(/[?#]/)[0];
  if (!clean || /\.[a-z0-9]{2,5}$/i.test(clean)) return true; // fichiers (pdf, exe, xml…)
  const blog = clean.match(/^\/blog\/([^/]+)\/(?:([^/]+)\/)?$/);
  if (blog && !routes.includes(clean)) return blog[2] ? arts.has(`${blog[1]}/${blog[2]}`) : cats.has(blog[1]);
  return routeRes.some((r) => r.test(clean));
}

describe("liens internes", () => {
  it("chaque lien interne du code mène à une page existante", () => {
    const broken: string[] = [];
    for (const f of files("src").filter((f) => !f.endsWith("App.tsx"))) {
      const src = readFileSync(f, "utf8");
      for (const m of src.matchAll(/\b(?:to|href|link|path|url|cta(?:Href|Link)?)\s*[=:]\s*["'`](\/[^"'`$\s{]*)["'`]/g)) {
        if (!exists(m[1])) broken.push(`${f} → ${m[1]}`);
      }
    }
    expect(broken).toEqual([]);
  });
  it("chaque article et catégorie du blog a une adresse valide", () => {
    for (const c of blogCategories) expect(exists(c.href)).toBe(true);
  });
  it("aucun article en ligne ne pointe vers un article encore en brouillon", () => {
    const drafts = new Set(blogArticles.filter((a) => !a.published).map((a) => `/blog/${a.categorySlug}/${a.slug}/`));
    const broken: string[] = [];
    for (const a of blogArticles.filter((a) => a.published)) {
      const text = JSON.stringify(articleContent[a.slug] ?? {});
      for (const m of text.matchAll(/\/blog\/[a-z0-9-]+\/[a-z0-9-]+\//g)) {
        if (drafts.has(m[0])) broken.push(`${a.slug} → ${m[0]}`);
      }
    }
    expect(broken).toEqual([]);
  });
});

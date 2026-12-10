import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { articleContent } from "../data/blog-articles-content";
import { blogArticles, blogCategories } from "../data/blog-data";
import { newsroomArticles } from "../data/newsroom-data";
import { sitemapPages, SITE_ORIGIN } from "../data/sitemap-pages";
import { renderSitemapXml } from "../lib/sitemap";

const targets = [
  ["daf-externalise", "daf-externalise-definition"],
  ["creation-societe", "creer-srl-belgique-2026"],
  ["controle-de-gestion", "suis-je-rentable-tpe"],
  ["fiscalite-belgique", "calcul-bureau-a-domicile"],
  ["tresorerie", "anticiper-flux-tresorerie"],
  ["tresorerie", "bfr-recrutement-impact-tresorerie"],
] as const;
const base = "https://mfinances.be";
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const EDITORIAL_REVISION_DATE = "2026-10-23";
const isRealDate = (d: string) => new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d;
// Les dates éditoriales sont saisies à l'heure belge.
const todayInBrussels = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Brussels" }).format(new Date());

describe("Six requested editorial revisions", () => {
  for (const [category, slug] of targets) {
    it(`${slug} has at least 1000 useful body words`, () => {
      const text = articleContent[slug].sections.flatMap((s) => s.paragraphs).join(" ");
      const prose = text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
      expect(prose.split(/\s+/).length).toBeGreaterThanOrEqual(1000);
    });
    it(`${slug} has four to six contextual internal links to existing pages`, () => {
      const text = articleContent[slug].sections.flatMap((s) => s.paragraphs).join(" ");
      const paths = [...text.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
      expect(paths.length).toBeGreaterThanOrEqual(4);
      expect(paths.length).toBeLessThanOrEqual(6);
      for (const path of paths.filter((p) => p.startsWith("/blog/"))) {
        expect(blogArticles.some((a) => `/blog/${a.categorySlug}/${a.slug}/` === path && a.published)).toBe(true);
      }
    });
    it(`${slug} keeps its URL and carries a revision date shown in the sitemap`, () => {
      const article = blogArticles.find((a) => a.slug === slug);
      expect(article?.canonical).toBe(`${base}/blog/${category}/${slug}/`);
      expect(article?.published).toBe(true);
      expect(article?.dateModified).toMatch(ISO_DATE);
      // Seule valeur figée : la révision éditoriale a eu lieu le 23/10/2026,
      // la date de révision ne peut donc jamais redescendre en dessous.
      expect(article!.dateModified! >= EDITORIAL_REVISION_DATE).toBe(true);
      const sitemap = renderSitemapXml({ origin: SITE_ORIGIN, pages: sitemapPages, blogArticles, blogCategories, newsroomArticles });
      expect(sitemap).toContain(`<loc>${base}/blog/${category}/${slug}/</loc><lastmod>${article!.dateModified}</lastmod>`);
    });
  }

  describe("revision date rules for every article", () => {
    const dated = blogArticles.filter((a) => a.dateModified !== undefined);
    it("has dated articles to check", () => {
      expect(dated.length).toBeGreaterThan(0);
    });
    for (const article of dated) {
      it(`${article.slug} has a real AAAA-MM-JJ revision date, not before publication, not in the future`, () => {
        const modified = article.dateModified!;
        expect(modified).toMatch(ISO_DATE);
        expect(isRealDate(modified)).toBe(true);
        expect(article.date).toMatch(ISO_DATE);
        expect(modified >= article.date).toBe(true);
        expect(modified <= todayInBrussels()).toBe(true);
      });
    }
  });
});

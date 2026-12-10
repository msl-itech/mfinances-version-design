import { describe, expect, it } from "vitest";
import { articleFingerprint, pageFingerprint, routeFiles } from "../../scripts/sitemap-freshness";
import fingerprints from "../data/sitemap-fingerprints.json";
import { sitemapPages } from "../data/sitemap-pages";
import { blogArticles } from "../data/blog-data";
import { articleContent } from "../data/blog-articles-content";
import { articleGeoFaqs } from "../data/article-geo-faqs";

const HOW_TO_FIX = "lance `bun scripts/update-sitemap-lastmod.ts`";
const routes = routeFiles();
const latest = (a: { date: string; dateModified?: string }) =>
  [a.dateModified, a.date].filter(Boolean).map((d) => d!.slice(0, 10)).sort().pop();

describe("sitemap lastmod stays in step with the content", () => {
  it("has a recorded fingerprint for every fixed page whose content is unchanged since its date", () => {
    const outdated = sitemapPages
      .filter((p) => (fingerprints.pages as Record<string, string>)[p.path] !== pageFingerprint(p.path, routes))
      .map((p) => p.path);
    expect(outdated, `Contenu modifié sans mise à jour de lastmod : ${HOW_TO_FIX}`).toEqual([]);
  });

  it("requires a newer dateModified when the text of a published article changes", () => {
    const recorded = fingerprints.articles as Record<string, { hash: string; lastmod: string }>;
    const outdated = blogArticles
      .filter((a) => a.published)
      .filter((a) => {
        const r = recorded[a.slug];
        return !r || r.hash !== articleFingerprint(a, articleContent[a.slug], articleGeoFaqs[a.slug]) || r.lastmod !== latest(a);
      })
      .map((a) => a.slug);
    expect(outdated, `Article modifié : mets sa dateModified à la date du jour, puis ${HOW_TO_FIX}`).toEqual([]);
  });
});

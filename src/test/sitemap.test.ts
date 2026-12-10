import { describe, expect, it } from "vitest";
import { renderSitemapXml } from "../lib/sitemap";
import { blogArticles, blogCategories } from "../data/blog-data";
import { newsroomArticles } from "../data/newsroom-data";
import { sitemapPages, SITE_ORIGIN } from "../data/sitemap-pages";

const xml = renderSitemapXml({ origin: SITE_ORIGIN, pages: sitemapPages, blogArticles, blogCategories, newsroomArticles });
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

describe("generated sitemap", () => {
  it("only uses mfinances.be addresses", () => {
    expect(locs.every((l) => l.startsWith("https://mfinances.be/"))).toBe(true);
  });
  it("includes the newsroom and its validated article", () => {
    expect(locs).toContain("https://mfinances.be/newsroom/");
    expect(locs).toContain("https://mfinances.be/newsroom/mika-musungayi-finance-connectee-odoo/");
  });
  it("gives every dated address a real past date", () => {
    const today = new Date().toISOString().slice(0, 10);
    const dates = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
    expect(dates.length).toBeGreaterThan(0);
    for (const d of dates) {
      expect(d).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(d <= today).toBe(true);
    }
  });
  it("uses an article's revision date", () => {
    expect(xml).toContain("creer-srl-belgique-2026/</loc><lastmod>2026-12-10</lastmod>");
  });
  it("has no priority or changefreq and no duplicates", () => {
    expect(xml).not.toMatch(/priority|changefreq/);
    expect(new Set(locs).size).toBe(locs.length);
  });
});

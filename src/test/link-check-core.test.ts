import { describe, it, expect } from "vitest";
import { extractLinks, extractSitemapUrls, isBroken } from "../../supabase/functions/_shared/link-check-core";

describe("vérification des liens", () => {
  it("extrait les liens utiles d'une page", () => {
    const html = `<a href="/contact/">x</a><a href="#top">a</a><a href="mailto:a@b.be">m</a><a class="c" href="https://www.youtube.com/@m#v">y</a>`;
    expect(extractLinks(html, "https://mfinances.be/")).toEqual(["https://mfinances.be/contact/", "https://www.youtube.com/@m"]);
  });
  it("lit le plan du site", () => {
    expect(extractSitemapUrls("<url><loc>https://mfinances.be/</loc></url><url><loc> https://mfinances.be/blog/ </loc></url>")).toEqual(["https://mfinances.be/", "https://mfinances.be/blog/"]);
  });
  it("signale une page introuvable du site", () => {
    expect(isBroken("https://mfinances.be/politique-cookies/", 404)).toBe(true);
    expect(isBroken("https://mfinances.be/", 200)).toBe(false);
  });
  it("ne signale un réseau social que s'il est introuvable", () => {
    expect(isBroken("https://www.linkedin.com/company/mfinancessrl", 999)).toBe(false);
    expect(isBroken("https://www.tiktok.com/@inconnu", 404)).toBe(true);
  });
  it("ignore les faux refus de Google et Odoo", () => {
    expect(isBroken("https://www.odoo.com/documentation/18.0/", 503)).toBe(false);
    expect(isBroken("https://support.google.com/chrome/answer/95647", 404)).toBe(false);
  });
  it("signale un site externe injoignable", () => {
    expect(isBroken("https://odoo.mfinances.be/appointment/11", 0)).toBe(true);
  });
});

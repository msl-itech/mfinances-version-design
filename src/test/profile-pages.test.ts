import { beforeEach, describe, expect, it } from "vitest";
import { bookingUrlWithContent } from "@/lib/appointment";
import { asblFaqs, TO_COMPLETE } from "@/data/profile-faqs";
import { readFileSync } from "node:fs";

describe("Pages de profil", () => {
  it.each([
    ["Essentiel", "277", "350"],
    ["Premium", "356", "450"],
    ["Excellence", "514", "650"],
  ])("le forfait ASBL %s associe le prix remisé %s au tarif plein %s", (name, price, fullPrice) => {
    const source = readFileSync("src/pages/Asbl.tsx", "utf8");
    const plans = [...source.matchAll(/\{ name: "([^"]+)", price: "(\d+)", fullPrice: "(\d+)"/g)]
      .map((match) => ({ name: match[1], price: match[2], fullPrice: match[3] }));
    expect(plans.filter((plan) => plan.name === name)).toEqual([{ name, price, fullPrice }]);
  });

  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("le bouton « Réserver un appel » garde l'attribution et ajoute utm_content=profil", () => {
    window.history.replaceState({}, "", "/?utm_source=google&utm_medium=organic&utm_campaign=asbl");
    const url = new URL(bookingUrlWithContent("profil"));
    expect(url.origin + url.pathname).toBe("https://odoo.mfinances.be/appointment/11");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      utm_source: "google", utm_medium: "organic", utm_campaign: "asbl", utm_content: "profil",
    });
  });

  it("la page ASBL ne publie que les questions dont la réponse est validée", () => {
    expect(asblFaqs.map((f) => f.q)).toEqual([
      "Une ASBL doit-elle tenir une comptabilité en partie double ?",
      "Où une ASBL dépose-t-elle ses comptes annuels ?",
      "Comment comptabiliser un subside ?",
      "Combien coûte un comptable pour une ASBL ?",
    ]);
    for (const f of asblFaqs) {
      expect(f.a).not.toContain(TO_COMPLETE);
      expect(f.a.trim().length).toBeGreaterThan(20);
    }
  });
});

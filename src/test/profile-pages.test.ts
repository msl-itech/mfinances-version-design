import { beforeEach, describe, expect, it } from "vitest";
import { bookingUrlWithContent } from "@/lib/appointment";
import { asblFaqs, independantsFaqs, veilleConversion, veilleFaqs, TO_COMPLETE } from "@/data/profile-faqs";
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

  it("la page Indépendants et startups ne publie que les questions dont la réponse vient du site", () => {
    expect(independantsFaqs.map((f) => f.q)).toEqual([
      "Quand faut-il passer d'indépendant en personne physique à une société ?",
      "Quelles cotisations sociales paie un indépendant en Belgique ?",
      "Quels frais un indépendant peut-il déduire ?",
      "Comment fonctionne la TVA quand on démarre son activité ?",
      "Qu'est-ce que la franchise de TVA pour les petites entreprises ?",
      "Combien coûte un comptable pour un indépendant ?",
    ]);
    for (const f of independantsFaqs) expect(f.a).not.toContain(TO_COMPLETE);
  });

  it("la FAQ Indépendants ne cite que des prix de la page Tarifs", () => {
    const text = independantsFaqs.find((f) => f.q.startsWith("Combien coûte"))!.a;
    const amounts = [...text.matchAll(/(\d+) € HTVA/g)].map((m) => Number(m[1]));
    expect(amounts).toEqual([350, 450, 800]);
  });

  it("la page Société en veille garde ses 4 questions d'origine, du général au particulier", () => {
    expect(veilleFaqs.map((f) => f.q)).toEqual([
      "Qu'est-ce qu'une société en veille ?",
      "Pourquoi maintenir une comptabilité pour une société sans activité ?",
      "Faut-il encore déposer des déclarations TVA ?",
      "Faut-il encore déposer des comptes annuels ?",
      "Que comprend le forfait Veille ?",
      "Puis-je passer à un forfait supérieur si je reprends mon activité ?",
    ]);
    for (const f of veilleFaqs) expect(f.a).not.toContain(TO_COMPLETE);
  });

  it("la FAQ Société en veille ne cite que le forfait à 175 € et le tarif horaire de 150 €", () => {
    const amounts = veilleFaqs.flatMap((f) => [...f.a.matchAll(/(\d[\d\s]*) €/g)].map((m) => Number(m[1].replace(/\s/g, ""))));
    expect(amounts).toEqual([175, 150]);
  });

  it("le bouton secondaire de Société en veille mène aux forfaits", () => {
    expect(veilleConversion.secondary).toEqual({ label: "Voir les forfaits", href: "/tarifs/" });
  });
});

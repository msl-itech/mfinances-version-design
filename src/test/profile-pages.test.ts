import { beforeEach, describe, expect, it } from "vitest";
import { bookingUrlWithContent } from "@/lib/appointment";
import { asblFaqs } from "@/data/profile-faqs";

describe("Pages de profil", () => {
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

  it("la page ASBL reprend les 8 questions demandées, dans l'ordre", () => {
    expect(asblFaqs.map((f) => f.q)).toEqual([
      "Une ASBL doit-elle tenir une comptabilité en partie double ?",
      "Quels seuils font passer une ASBL en grande association ?",
      "Où une ASBL dépose-t-elle ses comptes annuels ?",
      "Une ASBL doit-elle facturer la TVA ?",
      "Une ASBL peut-elle avoir des activités commerciales ?",
      "Comment comptabiliser un subside ?",
      "Que faut-il déclarer au registre UBO ?",
      "Combien coûte un comptable pour une ASBL ?",
    ]);
  });
});

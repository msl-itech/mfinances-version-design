import { beforeEach, describe, expect, it } from "vitest";
import { resolveAttribution, resolveUtm, withUtm } from "@/lib/utm-enrich";

function goTo(url: string) {
  window.history.pushState({}, "", url);
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  goTo("/");
});

describe("provenance du visiteur", () => {
  it("garde les quatre UTM après navigation interne", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3");
    resolveAttribution();
    goTo("/tarifs/");
    goTo("/contact/");
    expect(resolveAttribution()).toEqual({
      utm_source: "linkedin",
      utm_medium: "social",
      utm_campaign: "fin-annee",
      utm_content: "post-3",
    });
  });

  it("une nouvelle arrivée balisée remplace tout l'ancien jeu, sans mélange", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3");
    resolveAttribution();
    goTo("/?utm_source=google&utm_medium=cpc");
    expect(resolveAttribution()).toEqual({ utm_source: "google", utm_medium: "cpc", utm_campaign: "", utm_content: "" });
  });

  it("un utm_content seul ne remplace pas la provenance mémorisée", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_content=post-3");
    resolveAttribution();
    goTo("/tarifs/?utm_content=article");
    expect(resolveAttribution()).toMatchObject({ utm_source: "linkedin", utm_content: "post-3" });
  });

  it("sans UTM, retient le site d'origine de la session", () => {
    sessionStorage.setItem("mf_referrer", "https://www.google.com/");
    expect(resolveUtm()).toEqual({ utm_source: "google.com", utm_medium: "referral", utm_campaign: "" });
  });

  it("envoie trois champs à Odoo et écrit utm_content dans la description", () => {
    goTo("/?utm_source=linkedin&utm_medium=social&utm_campaign=fin-annee&utm_content=post-3");
    const lead = withUtm({ name: "Test", description: "Demande" });
    expect(lead).toMatchObject({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" });
    expect(lead).not.toHaveProperty("utm_content");
    expect(lead.description).toContain("Contenu (utm_content) : post-3");
  });
});

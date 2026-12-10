import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import BlogArticle from "@/pages/BlogArticle";

function LocationEcho() {
  const { pathname } = useLocation();
  return <div data-testid="location">{pathname}</div>;
}

describe("redirections d'anciennes adresses d'articles", () => {
  beforeEach(() => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  it("redirige /blog/fiscalite-belgique/pourquoi-comptable-aide-pas/ vers son adresse canonique", () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/blog/fiscalite-belgique/pourquoi-comptable-aide-pas/"]}>
          <Routes>
            <Route path="/blog/daf-externalise/pourquoi-comptable-aide-pas/" element={<LocationEcho />} />
            <Route path="/blog/:categorySlug/:articleSlug/" element={<BlogArticle />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );
    expect(screen.getByTestId("location").textContent).toBe("/blog/daf-externalise/pourquoi-comptable-aide-pas/");
  });

  it("redirige tout article publié demandé sous une mauvaise catégorie vers sa catégorie canonique", () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/blog/tresorerie/vvprbis-belgique/"]}>
          <Routes>
            <Route path="/blog/fiscalite-belgique/vvprbis-belgique/" element={<LocationEcho />} />
            <Route path="/blog/:categorySlug/:articleSlug/" element={<BlogArticle />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );
    expect(screen.getByTestId("location").textContent).toBe("/blog/fiscalite-belgique/vvprbis-belgique/");
  });

  it("affiche Article introuvable pour un slug inexistant", () => {
    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/blog/fiscalite-belgique/article-qui-nexiste-pas/"]}>
          <Routes>
            <Route path="/blog/:categorySlug/:articleSlug/" element={<BlogArticle />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );
    expect(screen.getByText("Article introuvable")).toBeTruthy();
  });
});
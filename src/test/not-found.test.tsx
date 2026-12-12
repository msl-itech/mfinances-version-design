import { describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { Link, MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import NotFound from "@/pages/NotFound";

function CurrentAddress() {
  const location = useLocation();
  return <output aria-label="Adresse actuelle">{location.pathname}{location.search}</output>;
}

describe("adresses inconnues", () => {
  it("signale 404 et noindex uniquement tant que la page introuvable est montée", async () => {
    cleanup();
    const { unmount } = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/adresse-inconnue/"]}>
          <Routes>
            <Route path="/" element={<Link to="/autre-inconnue/">Adresse inconnue</Link>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>,
    );
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="prerender-status-code"]')?.getAttribute("content")).toBe("404");
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute("content")).toBe("noindex, nofollow");
    });
    fireEvent.click(screen.getByRole("link", { name: "Retour à l'accueil" }));
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="prerender-status-code"]')).toBeNull();
      expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
    });
    fireEvent.click(screen.getByRole("link", { name: "Adresse inconnue" }));
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="prerender-status-code"]')?.getAttribute("content")).toBe("404");
    });
    unmount();
    await waitFor(() => {
      expect(document.head.querySelector('meta[name="prerender-status-code"]')).toBeNull();
      expect(document.head.querySelector('meta[name="robots"]')).toBeNull();
    });
  });

  it.each(["/adresse-inconnue/", "/services/service-inconnu/", "/inconnu/profond/?utm_source=test"])(
    "conserve %s au lieu de rediriger automatiquement vers l’accueil",
    (address) => {
      render(
        <HelmetProvider>
          <MemoryRouter initialEntries={[address]}>
            <CurrentAddress />
            <Routes>
              <Route path="/" element={<div>Accueil automatique</div>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </MemoryRouter>
        </HelmetProvider>,
      );
      expect(screen.getByLabelText("Adresse actuelle").textContent).toBe(address);
      expect(screen.queryByText("Accueil automatique")).toBeNull();
    },
  );
});
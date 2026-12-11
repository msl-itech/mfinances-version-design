import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import NotFound from "@/pages/NotFound";

function CurrentAddress() {
  const location = useLocation();
  return <output aria-label="Adresse actuelle">{location.pathname}{location.search}</output>;
}

describe("adresses inconnues", () => {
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
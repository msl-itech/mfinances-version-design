import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ChatBot from "@/components/ChatBot";
import { submitLead, type SubmitResult } from "@/lib/odoo-submit";
import { trackChatbotEvent } from "@/lib/chatbot-analytics";
import { leadSuccessText } from "@/lib/chatbot-copy";
import { BOOKING_URL } from "@/lib/appointment";

const attribution = vi.hoisted(() => ({
  utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee", utm_content: "post-3",
}));

vi.mock("@/lib/odoo-submit", () => ({ submitLead: vi.fn() }));
vi.mock("@/lib/chatbot-analytics", () => ({ trackChatbotEvent: vi.fn(), getSessionId: () => "test" }));
vi.mock("@/lib/clarity-events", () => ({ trackEvent: vi.fn(), tagCtaContext: vi.fn() }));
vi.mock("@/lib/utm-enrich", () => ({
  buildUtmQuery: (url: string) => url,
  resolveAttribution: () => ({ ...attribution }),
}));
vi.mock("@/lib/visitor-tracker", () => ({ getMFContext: () => ({ behaviorScore: 12, pages: [], source: "direct", visitCount: 1, timeSeconds: 0 }) }));

beforeEach(() => {
  vi.clearAllMocks();
  attribution.utm_content = "post-3";
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response('data: [DONE]\n', { status: 200 })));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

async function sendLead() {
  render(<MemoryRouter><ChatBot /></MemoryRouter>);
  fireEvent.click(screen.getByRole("button", { name: "Ouvrir le chat" }));
  fireEvent.change(screen.getByPlaceholderText("Posez votre question..."), { target: { value: "Bonjour" } });
  fireEvent.click(screen.getByRole("button", { name: "Envoyer le message" }));
  await screen.findByPlaceholderText("votre@email.com");
  fireEvent.change(screen.getByPlaceholderText("votre@email.com"), { target: { value: "test@exemple.be" } });
  fireEvent.click(screen.getByRole("button", { name: /^Envoyer$/ }));
}

describe("envoi du lead chatbot", () => {
  it("pose chatbot si utm_content est vide sans modifier source, médium ou campagne", async () => {
    attribution.utm_content = "";
    vi.mocked(submitLead).mockResolvedValue({ success: true, message: "ok" });
    await sendLead();
    await waitFor(() => expect(submitLead).toHaveBeenCalledTimes(1));
    const sent = vi.mocked(submitLead).mock.calls[0][0];
    expect(sent).toMatchObject({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" });
    expect(sent.description).toContain("<td>chatbot</td>");
    expect(sent).not.toHaveProperty("utm_content");
    expect(attribution.utm_content).toBe("");
  });

  it("attend le résultat sans bloquer la conversation puis garde la confirmation de succès", async () => {
    let resolve: ((result: SubmitResult) => void) | undefined;
    vi.mocked(submitLead).mockImplementation(() => new Promise((done) => { resolve = done; }));
    await sendLead();
    // La provenance part dans les champs de la piste, pas seulement dans la description.
    const sent = vi.mocked(submitLead).mock.calls[0][0];
    expect(sent).toMatchObject({ utm_source: "linkedin", utm_medium: "social", utm_campaign: "fin-annee" });
    expect(sent).not.toHaveProperty("utm_content");
    expect(sent.description).toContain("post-3");
    expect(screen.getByRole("button", { name: "Envoi…" })).toBeDisabled();
    await waitFor(() => expect(screen.getByPlaceholderText("Posez votre question...")).not.toBeDisabled());
    expect(vi.mocked(trackChatbotEvent).mock.calls.flat()).not.toContain("lead_submitted");
    expect(screen.getByRole("log").textContent).not.toContain("Merci ! Mika");
    await act(async () => { resolve?.({ success: true, message: "ok" }); });
    await waitFor(() => expect(trackChatbotEvent).toHaveBeenCalledWith("lead_submitted"));
    const booking = new URL(BOOKING_URL);
    booking.searchParams.set("utm_content", "chatbot");
    const expected = leadSuccessText("test@exemple.be", booking.toString());
    expect(screen.getByRole("log").textContent).toContain(expected.split("**")[0]);
    expect(screen.getByRole("log").textContent).toContain("test@exemple.be");
    expect(trackChatbotEvent).not.toHaveBeenCalledWith("lead_failed");
  });

  it.each(["fallback", "rejection"])("signale et enregistre l’échec %s, sans confirmer le rappel", async (failure) => {
    if (failure === "fallback") vi.mocked(submitLead).mockResolvedValue({ success: true, message: "fallback" });
    else vi.mocked(submitLead).mockRejectedValue(new Error("Échec réseau"));
    await sendLead();
    await waitFor(() => expect(trackChatbotEvent).toHaveBeenCalledWith("lead_failed"));
    expect(trackChatbotEvent).not.toHaveBeenCalledWith("lead_submitted");
    expect(screen.getByRole("log").textContent).toContain("Je n'ai pas pu transmettre votre demande. Appelez Mika au +32 2 886 05 50 ou réservez directement un appel.");
    expect(screen.getByRole("log").textContent).not.toContain("Merci ! Mika");
    expect(screen.getByRole("link", { name: "réservez directement un appel" }).getAttribute("href")).toContain(BOOKING_URL);
    expect(screen.queryByRole("button", { name: "Envoi…" })).not.toBeInTheDocument();
  });
});
/**
 * Chatbot Analytics, tracking anonyme et léger des interactions chatbot.
 * Insertion directe dans la table chatbot_events (RLS autorise INSERT anon).
 */
import { supabase } from "@/integrations/supabase/client";
import { isProductionHost } from "../../supabase/functions/_shared/production-host";

const SESSION_KEY = "mf_chatbot_session";

export function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return `anon-${Date.now()}`;
  }
}

export type ChatbotEventType =
  | "opened"
  | "message_sent"
  | "closed"
  | "article_click"
  | "booking_click"
  | "diagnostic_click"
  | "guide_click"
  | "contact_click"
  | "lead_submitted"
  | "lead_failed";

export async function trackChatbotEvent(eventType: ChatbotEventType): Promise<void> {
  try {
    const sessionId = getSessionId();
    const pagePath = typeof window !== "undefined" ? window.location.pathname : null;
    // Fire-and-forget — never block UI
    await supabase.from("chatbot_events").insert({
      event_type: eventType,
      session_id: sessionId,
      page_path: pagePath,
      // Aperçu, adresse de test, poste local : marqués comme essais et exclus des statistiques.
      is_test: typeof window === "undefined" || !isProductionHost(window.location.hostname),
    });
  } catch {
    // Silent fail — analytics ne doit jamais casser l'UX
  }
}

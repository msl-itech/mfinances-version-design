import { buildUtmQuery } from "@/lib/utm-enrich";

/** Shared destination for all appointment CTAs. */
export const BOOKING_URL = "https://odoo.mfinances.be/appointment/11";

/** Booking link that keeps the visitor's source/medium/campaign and adds where the click came from. */
export function bookingUrlWithContent(content: string): string {
  try {
    const url = new URL(buildUtmQuery(BOOKING_URL));
    url.searchParams.set("utm_content", content);
    return url.toString();
  } catch {
    return BOOKING_URL;
  }
}

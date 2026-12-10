import { beforeEach, describe, expect, it } from "vitest";
import { buildUtmQuery } from "@/lib/utm-enrich";
import { BOOKING_URL } from "@/lib/appointment";

describe("Article booking attribution", () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState({}, "", "/");
  });

  it("keeps source, medium and campaign when adding article content attribution", () => {
    window.history.replaceState({}, "", "/?utm_source=google&utm_medium=organic&utm_campaign=fiscalite");
    const booking = new URL(buildUtmQuery(BOOKING_URL));
    booking.searchParams.set("utm_content", "article");

    expect(booking.origin + booking.pathname).toBe("https://odoo.mfinances.be/appointment/11");
    expect(booking.searchParams.get("utm_source")).toBe("google");
    expect(booking.searchParams.get("utm_medium")).toBe("organic");
    expect(booking.searchParams.get("utm_campaign")).toBe("fiscalite");
    expect(booking.searchParams.get("utm_content")).toBe("article");
  });

  it("retains stored attribution when the article has no query parameters", () => {
    localStorage.setItem("mf_utm", JSON.stringify({
      utm_source: "newsletter", utm_medium: "email", utm_campaign: "decembre",
      saved_at: new Date().toISOString(),
    }));
    const booking = new URL(buildUtmQuery(BOOKING_URL));
    booking.searchParams.set("utm_content", "article");

    expect(Object.fromEntries(booking.searchParams)).toEqual({
      utm_source: "newsletter", utm_medium: "email", utm_campaign: "decembre", utm_content: "article",
    });
  });
});
export type ContactEvent = "whatsapp_click" | "phone_click" | "directions_click" | "booking_click" | "quote_whatsapp_open";
type EventParams = { page_path: string; source: string; service?: string; booking_type?: string };

export function sendContactEvent(event: ContactEvent, params: Omit<EventParams, "page_path">) {
  if (typeof window === "undefined") return;
  const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
  // These are contact-intent events, not confirmed enquiries or sales.
  // Never forward user name, phone, notes, WhatsApp link text or query strings.
  analytics.gtag?.("event", event, {
    page_path: window.location.pathname,
    ...params,
    transport_type: "beacon",
  });
}

export function contactEventForHref(rawHref: string, origin: string): ContactEvent | undefined {
  if (rawHref.startsWith("tel:")) return "phone_click";
  try {
    const url = new URL(rawHref, origin);
    if (url.protocol !== "https:" && url.protocol !== "http:") return undefined;
    if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)) return "whatsapp_click";
    if (url.hostname === "maps.google.com" || url.hostname === "maps.app.goo.gl" ||
        ((url.hostname === "www.google.com" || url.hostname === "google.com") && url.pathname.startsWith("/maps"))) {
      return "directions_click";
    }
    if (url.origin === origin && url.pathname.replace(/\/$/, "") === "/book-your-cars") return "booking_click";
  } catch { /* ignore unrelated links */ }
  return undefined;
}

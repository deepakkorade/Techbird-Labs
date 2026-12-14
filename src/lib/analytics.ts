"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params || {});
  }

  if (typeof window.fbq === "function") {
    if (eventName === "form_submit" || eventName === "demo_booking") {
      window.fbq("track", "Lead", params || {});
    } else if (eventName === "whatsapp_click") {
      window.fbq("track", "Contact", params || {});
    } else {
      window.fbq("trackCustom", eventName, params || {});
    }
  }
}

export function trackWhatsAppClick(source: string) {
  trackEvent("whatsapp_click", { source });
}

export function trackFormSubmit(formType: "quote" | "demo" | "brochure", source: string) {
  trackEvent("form_submit", { form_type: formType, source });
}

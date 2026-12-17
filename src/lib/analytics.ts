"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

const UTM_STORAGE_KEY = "techbird_utm_context";

export function captureUtmParams() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get("utm_source");
    const medium = params.get("utm_medium");
    const campaign = params.get("utm_campaign");
    if (source || medium || campaign) {
      const tag = [
        source ? `source=${source}` : null,
        medium ? `medium=${medium}` : null,
        campaign ? `campaign=${campaign}` : null,
      ]
        .filter(Boolean)
        .join(", ");
      window.sessionStorage.setItem(UTM_STORAGE_KEY, tag);
    }
  } catch {
    // Ignore storage restriction
  }
}

export function getSourceWithUtm(basePath: string): string {
  if (typeof window === "undefined") return basePath;
  try {
    const utm = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return utm ? `${basePath} [${utm}]` : basePath;
  } catch {
    return basePath;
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

export function trackFormSubmit(
  formType: "quote" | "demo" | "brochure" | "callback",
  source: string
) {
  trackEvent("form_submit", { form_type: formType, source });
}

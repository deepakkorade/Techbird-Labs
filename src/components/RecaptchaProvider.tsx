"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          size?: "normal" | "compact" | "invisible";
          badge?: "bottomright" | "bottomleft" | "inline";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
      execute: (widgetIdOrSiteKey?: number | string, options?: { action: string }) => unknown;
    };
    __techbirdRecaptchaOnLoad?: () => void;
  }
}

const isProduction = process.env.NODE_ENV === "production";

export const RECAPTCHA_SITE_KEY =
  (isProduction
    ? process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
    : process.env.NEXT_PUBLIC_RECAPTCHA_LOCAL_SITE_KEY ||
      process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
  )?.trim() || "";

interface RecaptchaContextValue {
  enabled: boolean;
  execute: () => Promise<string>;
  reset: () => void;
}

const RecaptchaContext = createContext<RecaptchaContextValue>({
  enabled: false,
  execute: async () => "",
  reset: () => {},
});

/**
 * Global Google reCAPTCHA v2 Invisible provider mounted in RootLayout.
 * Shows the floating bottom-right "protected by reCAPTCHA" badge across
 * the entire website and exposes execute() for all forms.
 */
export function RecaptchaProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);
  const pendingResolveRef = useRef<((token: string) => void) | null>(null);
  const [siteKey, setSiteKey] = useState(RECAPTCHA_SITE_KEY);

  // Runtime fallback if NEXT_PUBLIC_RECAPTCHA_SITE_KEY wasn't present at build time
  useEffect(() => {
    if (siteKey) return;

    let cancelled = false;
    fetch("/api/config/recaptcha")
      .then((res) => (res.ok ? res.json() : { siteKey: "" }))
      .then((data: { siteKey?: string }) => {
        if (cancelled) return;
        const runtimeKey = (data.siteKey || "").trim();
        if (runtimeKey) setSiteKey(runtimeKey);
      })
      .catch(() => {
        // Ignore config fetch failure
      });

    return () => {
      cancelled = true;
    };
  }, [siteKey]);

  useEffect(() => {
    if (!siteKey) return;

    let unmounted = false;
    const containerEl = containerRef.current;

    const mountWidget = () => {
      if (unmounted || !containerEl || !window.grecaptcha) return;
      if (typeof window.grecaptcha.ready !== "function") return;

      window.grecaptcha.ready(() => {
        if (unmounted || !containerEl || !window.grecaptcha?.render) return;
        if (widgetIdRef.current !== null) return;

        containerEl.innerHTML = "";
        widgetIdRef.current = window.grecaptcha.render(containerEl, {
          sitekey: siteKey,
          size: "invisible",
          badge: "bottomright",
          callback: (token: string) => {
            if (pendingResolveRef.current) {
              const resolve = pendingResolveRef.current;
              pendingResolveRef.current = null;
              resolve(token);
            }
          },
          "expired-callback": () => {
            if (pendingResolveRef.current) {
              const resolve = pendingResolveRef.current;
              pendingResolveRef.current = null;
              resolve("");
            }
          },
          "error-callback": () => {
            if (pendingResolveRef.current) {
              const resolve = pendingResolveRef.current;
              pendingResolveRef.current = null;
              resolve("");
            }
          },
        });
      });
    };

    if (window.grecaptcha && typeof window.grecaptcha.ready === "function") {
      mountWidget();
    } else {
      window.__techbirdRecaptchaOnLoad = () => {
        mountWidget();
      };

      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src^="https://www.google.com/recaptcha/api.js"]'
      );

      if (!existingScript) {
        const script = document.createElement("script");
        script.src =
          "https://www.google.com/recaptcha/api.js?onload=__techbirdRecaptchaOnLoad&render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      unmounted = true;
      widgetIdRef.current = null;
      pendingResolveRef.current = null;
      if (containerEl) {
        containerEl.innerHTML = "";
      }
    };
  }, [siteKey]);

  const reset = useCallback(() => {
    if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
      window.grecaptcha.reset(widgetIdRef.current);
    }
  }, []);

  const execute = useCallback(() => {
    if (!siteKey) return Promise.resolve("");
    if (widgetIdRef.current === null || !window.grecaptcha?.execute) {
      return Promise.resolve("");
    }

    return new Promise<string>((resolve) => {
      const timeoutId = window.setTimeout(() => {
        if (pendingResolveRef.current) {
          pendingResolveRef.current = null;
          resolve("");
        }
      }, 30000);

      pendingResolveRef.current = (token: string) => {
        window.clearTimeout(timeoutId);
        resolve(token);
      };

      try {
        window.grecaptcha?.reset(widgetIdRef.current!);
        window.grecaptcha?.execute(widgetIdRef.current!);
      } catch {
        window.clearTimeout(timeoutId);
        pendingResolveRef.current = null;
        resolve("");
      }
    });
  }, [siteKey]);

  return (
    <RecaptchaContext.Provider value={{ enabled: Boolean(siteKey), execute, reset }}>
      {children}
      {siteKey ? <div ref={containerRef} /> : null}
    </RecaptchaContext.Provider>
  );
}

export function useRecaptcha() {
  return useContext(RecaptchaContext);
}

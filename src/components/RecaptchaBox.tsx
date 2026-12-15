"use client";

import React, { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      render: (
        container: HTMLElement,
        params: {
          sitekey: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
    __techbirdRecaptchaCallbacks?: Array<() => void>;
    __techbirdRecaptchaOnLoad?: () => void;
  }
}

const isProduction = process.env.NODE_ENV === "production";

export const RECAPTCHA_SITE_KEY = (
  isProduction
    ? process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
    : process.env.NEXT_PUBLIC_RECAPTCHA_LOCAL_SITE_KEY ||
      process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY
)?.trim() || "";

interface RecaptchaBoxProps {
  onTokenChange: (token: string) => void;
  resetSignal?: number;
}

/**
 * Renders Google reCAPTCHA v2 ("I'm not a robot") when a site key is configured.
 * Works reliably across React Strict Mode and Next.js App Router navigation.
 */
export function RecaptchaBox({ onTokenChange, resetSignal = 0 }: RecaptchaBoxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);
  const callbackRef = useRef(onTokenChange);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    callbackRef.current = onTokenChange;
  }, [onTokenChange]);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return;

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
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (token: string) => callbackRef.current(token),
          "expired-callback": () => callbackRef.current(""),
          "error-callback": () => callbackRef.current(""),
        });
      });
    };

    if (window.grecaptcha && typeof window.grecaptcha.ready === "function") {
      mountWidget();
    } else {
      if (!window.__techbirdRecaptchaCallbacks) {
        window.__techbirdRecaptchaCallbacks = [];
      }
      window.__techbirdRecaptchaCallbacks.push(mountWidget);

      window.__techbirdRecaptchaOnLoad = () => {
        const queue = window.__techbirdRecaptchaCallbacks || [];
        while (queue.length > 0) {
          const fn = queue.shift();
          fn?.();
        }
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
        script.onerror = () => {
          if (!unmounted) setLoadError(true);
        };
        document.head.appendChild(script);
      }
    }

    return () => {
      unmounted = true;
      widgetIdRef.current = null;
      if (containerEl) {
        containerEl.innerHTML = "";
      }
    };
  }, []);

  useEffect(() => {
    if (resetSignal > 0 && widgetIdRef.current !== null && window.grecaptcha?.reset) {
      window.grecaptcha.reset(widgetIdRef.current);
      callbackRef.current("");
    }
  }, [resetSignal]);

  if (!RECAPTCHA_SITE_KEY) return null;

  return (
    <div className="pt-1">
      <div ref={containerRef} />
      {loadError ? (
        <p className="mt-1 text-xs text-red-700">
          Could not load reCAPTCHA. Please check your internet connection or refresh.
        </p>
      ) : null}
    </div>
  );
}

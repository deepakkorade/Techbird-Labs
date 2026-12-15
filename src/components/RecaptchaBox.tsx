"use client";

import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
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
    __techbirdRecaptchaCallbacks?: Array<() => void>;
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

export interface RecaptchaBoxHandle {
  execute: () => Promise<string>;
  reset: () => void;
  isEnabled: () => boolean;
}

interface RecaptchaBoxProps {
  onReadyChange?: (enabled: boolean) => void;
}

/**
 * Google reCAPTCHA v2 Invisible widget.
 * Uses build-time env OR runtime /api/config/recaptcha fallback.
 * Executes automatically on form submit via ref.execute().
 */
export const RecaptchaBox = forwardRef<RecaptchaBoxHandle, RecaptchaBoxProps>(
  function RecaptchaBox({ onReadyChange }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const widgetIdRef = useRef<number | null>(null);
    const readyRef = useRef(onReadyChange);
    const pendingResolveRef = useRef<((token: string) => void) | null>(null);
    const [siteKey, setSiteKey] = useState(RECAPTCHA_SITE_KEY);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
      readyRef.current = onReadyChange;
    }, [onReadyChange]);

    // Runtime fallback if NEXT_PUBLIC_RECAPTCHA_SITE_KEY wasn't present at build time
    useEffect(() => {
      if (siteKey) {
        readyRef.current?.(true);
        return;
      }

      let cancelled = false;
      fetch("/api/config/recaptcha")
        .then((res) => (res.ok ? res.json() : { siteKey: "" }))
        .then((data: { siteKey?: string }) => {
          if (cancelled) return;
          const runtimeKey = (data.siteKey || "").trim();
          if (runtimeKey) {
            setSiteKey(runtimeKey);
            readyRef.current?.(true);
          } else {
            readyRef.current?.(false);
          }
        })
        .catch(() => {
          if (!cancelled) readyRef.current?.(false);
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
            badge: "inline",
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
        pendingResolveRef.current = null;
        if (containerEl) {
          containerEl.innerHTML = "";
        }
      };
    }, [siteKey]);

    useImperativeHandle(ref, () => ({
      isEnabled: () => Boolean(siteKey),
      reset: () => {
        if (widgetIdRef.current !== null && window.grecaptcha?.reset) {
          window.grecaptcha.reset(widgetIdRef.current);
        }
      },
      execute: () => {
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
      },
    }));

    if (!siteKey) return null;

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
);

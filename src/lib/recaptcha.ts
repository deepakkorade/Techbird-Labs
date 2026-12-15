/**
 * Server-side Google reCAPTCHA verification (supports v2 Checkbox & v3).
 * Uses RECAPTCHA_LOCAL_SECRET_KEY (if set) in development, otherwise RECAPTCHA_SECRET_KEY.
 */

export async function verifyRecaptchaToken(
  token: string,
  remoteIp?: string | null
): Promise<{ ok: boolean; skipped?: boolean; error?: string }> {
  const isProduction = process.env.NODE_ENV === "production";
  const secret = (
    isProduction
      ? process.env.RECAPTCHA_SECRET_KEY
      : process.env.RECAPTCHA_LOCAL_SECRET_KEY || process.env.RECAPTCHA_SECRET_KEY
  )?.trim();

  // If secret key is not yet configured in .env, skip gracefully
  if (!secret) {
    return { ok: true, skipped: true };
  }

  if (!token || !token.trim()) {
    return { ok: false, error: "Please complete the reCAPTCHA verification." };
  }

  try {
    const params = new URLSearchParams({
      secret,
      response: token.trim(),
    });
    if (remoteIp) {
      params.set("remoteip", remoteIp);
    }

    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    if (!res.ok) {
      return { ok: false, error: "Unable to verify reCAPTCHA right now. Please try again." };
    }

    const data = (await res.json()) as {
      success?: boolean;
      score?: number;
    };

    if (!data.success) {
      return { ok: false, error: "reCAPTCHA verification failed. Please try again." };
    }

    // If using reCAPTCHA v3, also validate score
    if (typeof data.score === "number" && data.score < 0.4) {
      return { ok: false, error: "Request blocked by spam protection. Please WhatsApp us." };
    }

    return { ok: true };
  } catch (err) {
    console.error("reCAPTCHA verification error:", err);
    return { ok: false, error: "reCAPTCHA check failed. Please try again." };
  }
}

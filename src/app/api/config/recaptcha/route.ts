import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Returns the public Google reCAPTCHA site key at runtime so the widget
 * works even on hosts that inject environment variables only at runtime.
 */
export async function GET() {
  const isProduction = process.env.NODE_ENV === "production";
  const siteKey =
    (isProduction
      ? process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || process.env.RECAPTCHA_SITE_KEY
      : process.env.NEXT_PUBLIC_RECAPTCHA_LOCAL_SITE_KEY ||
        process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
        process.env.RECAPTCHA_SITE_KEY
    )?.trim() || "";

  return NextResponse.json(
    { siteKey },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

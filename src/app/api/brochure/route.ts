import { NextRequest, NextResponse } from "next/server";
import { createLead } from "@/lib/db";
import { dispatchNewLeadAlerts } from "@/lib/notifications";
import { verifyRecaptchaToken } from "@/lib/recaptcha";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const honeypot = String(body.companyFax || "");
    if (honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, downloadUrl: "/api/brochure/pdf" });
    }

    const remoteIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const recaptcha = await verifyRecaptchaToken(String(body.recaptchaToken || ""), remoteIp);
    if (!recaptcha.ok) {
      return NextResponse.json({ error: recaptcha.error }, { status: 400 });
    }

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const sourcePage = String(body.sourcePage || "/");

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    if (phone.replace(/[^0-9]/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone or WhatsApp number." },
        { status: 400 }
      );
    }

    const lead = await createLead({
      type: "brochure",
      name,
      phone,
      services: ["Company Profile PDF Download"],
      sourcePage,
    });

    await dispatchNewLeadAlerts(lead);

    return NextResponse.json({
      ok: true,
      id: lead.id,
      downloadUrl: "/api/brochure/pdf",
    });
  } catch (error) {
    console.error("POST /api/brochure error:", error);
    return NextResponse.json(
      { error: "Could not unlock brochure right now. Please try again." },
      { status: 500 }
    );
  }
}

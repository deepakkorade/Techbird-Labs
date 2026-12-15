import { NextRequest, NextResponse } from "next/server";
import { createLead } from "@/lib/db";
import { dispatchNewLeadAlerts } from "@/lib/notifications";
import { verifyRecaptchaToken } from "@/lib/recaptcha";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const honeypot = String(body.companyFax || "");
    if (honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 200 });
    }

    const remoteIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const recaptcha = await verifyRecaptchaToken(String(body.recaptchaToken || ""), remoteIp);
    if (!recaptcha.ok) {
      return NextResponse.json({ error: recaptcha.error }, { status: 400 });
    }

    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const businessType = String(body.businessType || "").trim();
    const preferredDate = String(body.preferredDate || "").trim();
    const preferredSlot = String(body.preferredSlot || "").trim();
    const message = String(body.message || "").trim();
    const sourcePage = String(body.sourcePage || "/contact");

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    if (phone.replace(/[^0-9]/g, "").length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone / WhatsApp number." },
        { status: 400 }
      );
    }

    if (!preferredDate || !preferredSlot) {
      return NextResponse.json(
        { error: "Please choose a preferred demo date and time slot." },
        { status: 400 }
      );
    }

    const lead = await createLead({
      type: "demo",
      name,
      phone,
      email,
      businessType,
      services: ["Free Demo / Consultation"],
      preferredDate,
      preferredSlot,
      message,
      sourcePage,
    });

    await dispatchNewLeadAlerts(lead);

    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch (error) {
    console.error("POST /api/demo error:", error);
    return NextResponse.json(
      { error: "Unable to schedule demo right now. Please call +91-9763626413." },
      { status: 500 }
    );
  }
}

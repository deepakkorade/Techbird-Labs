import { NextRequest, NextResponse } from "next/server";
import { createLead } from "@/lib/db";
import { dispatchNewLeadAlerts } from "@/lib/notifications";
import { verifyRecaptchaToken } from "@/lib/recaptcha";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let name = "";
    let phone = "";
    let email = "";
    let businessType = "";
    let services: string[] = [];
    let budgetRange = "";
    let message = "";
    let wizardSummary = "";
    let sourcePage = "/contact";
    let honeypot = "";
    let recaptchaToken = "";
    let attachmentName: string | undefined;
    let attachmentSize: number | undefined;

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      honeypot = String(formData.get("companyFax") || "");
      recaptchaToken = String(formData.get("recaptchaToken") || "");
      name = String(formData.get("name") || "");
      phone = String(formData.get("phone") || "");
      email = String(formData.get("email") || "");
      businessType = String(formData.get("businessType") || "");
      budgetRange = String(formData.get("budgetRange") || "");
      message = String(formData.get("message") || "");
      wizardSummary = String(formData.get("wizardSummary") || "");
      sourcePage = String(formData.get("sourcePage") || "/contact");

      const servicesRaw = formData.getAll("services").map(String);
      if (servicesRaw.length === 1 && servicesRaw[0].startsWith("[")) {
        try {
          services = JSON.parse(servicesRaw[0]);
        } catch {
          services = servicesRaw;
        }
      } else {
        services = servicesRaw.filter(Boolean);
      }

      const file = formData.get("attachment");
      if (file && typeof file === "object" && "name" in file && "size" in file) {
        const uploaded = file as File;
        if (uploaded.size > 0) {
          if (uploaded.size > 5 * 1024 * 1024) {
            return NextResponse.json(
              { error: "Uploaded file must be 5 MB or smaller." },
              { status: 400 }
            );
          }
          attachmentName = uploaded.name;
          attachmentSize = uploaded.size;
        }
      }
    } else {
      const body = await req.json();
      honeypot = String(body.companyFax || "");
      recaptchaToken = String(body.recaptchaToken || "");
      name = String(body.name || "");
      phone = String(body.phone || "");
      email = String(body.email || "");
      businessType = String(body.businessType || "");
      services = Array.isArray(body.services) ? body.services.map(String) : [];
      budgetRange = String(body.budgetRange || "");
      message = String(body.message || "");
      wizardSummary = String(body.wizardSummary || "");
      sourcePage = String(body.sourcePage || "/contact");
    }

    // Silent honeypot rejection for bots
    if (honeypot.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" }, { status: 200 });
    }

    const remoteIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
    const recaptcha = await verifyRecaptchaToken(recaptchaToken, remoteIp);
    if (!recaptcha.ok) {
      return NextResponse.json({ error: recaptcha.error }, { status: 400 });
    }

    if (name.trim().length < 2) {
      return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
    }

    const digits = phone.replace(/[^0-9]/g, "");
    if (digits.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone or WhatsApp number." },
        { status: 400 }
      );
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const lead = await createLead({
      type: "quote",
      name,
      phone,
      email,
      businessType,
      services,
      budgetRange,
      message,
      attachmentName,
      attachmentSize,
      wizardSummary,
      sourcePage,
    });

    await dispatchNewLeadAlerts(lead);

    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch (error) {
    console.error("POST /api/leads error:", error);
    return NextResponse.json(
      { error: "Unable to submit your enquiry right now. Please WhatsApp +91-9763626413." },
      { status: 500 }
    );
  }
}

import nodemailer from "nodemailer";
import type { LeadRecord } from "./types";
import { SITE } from "@/data/site";

function buildLeadSummaryText(lead: LeadRecord): string {
  const lines = [
    `New ${lead.type.toUpperCase()} Lead — ${SITE.name}`,
    `Name: ${lead.name}`,
    `Phone / WhatsApp: ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : null,
    lead.businessType ? `Business Type: ${lead.businessType}` : null,
    lead.services?.length ? `Services: ${lead.services.join(", ")}` : null,
    lead.budgetRange ? `Budget: ${lead.budgetRange}` : null,
    lead.preferredDate ? `Demo Date: ${lead.preferredDate} (${lead.preferredSlot || "Any slot"})` : null,
    lead.wizardSummary ? `Wizard Suggestion: ${lead.wizardSummary}` : null,
    lead.attachmentName ? `Attachment: ${lead.attachmentName}` : null,
    lead.message ? `Message: ${lead.message}` : null,
    `Source: ${lead.sourcePage || "/contact"}`,
    `Received: ${lead.createdAt}`,
  ].filter(Boolean);
  return lines.join("\n");
}

function buildLeadHtml(lead: LeadRecord): string {
  const rows = [
    ["Lead Type", lead.type.toUpperCase()],
    ["Name", lead.name],
    ["Phone / WhatsApp", lead.phone],
    ["Email", lead.email || "—"],
    ["Business Type", lead.businessType || "—"],
    ["Services", lead.services?.length ? lead.services.join(", ") : "—"],
    ["Budget", lead.budgetRange || "—"],
    ["Demo Date / Slot", lead.preferredDate ? `${lead.preferredDate} (${lead.preferredSlot || ""})` : "—"],
    ["Wizard Context", lead.wizardSummary || "—"],
    ["Attachment", lead.attachmentName || "—"],
    ["Message", lead.message || "—"],
    ["Source Page", lead.sourcePage || "—"],
  ];

  const tableRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;color:#0F374D;background:#f8fafc;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;color:#14213D;">${escapeHtml(v)}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
      <div style="background:#0F374D;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:20px;">New ${escapeHtml(lead.type.toUpperCase())} Enquiry — Techbird Labs</h2>
        <p style="margin:4px 0 0;color:#E6D6C0;font-size:13px;">${SITE.tagline}</p>
      </div>
      <div style="padding:20px 24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">${tableRows}</table>
        <p style="margin:18px 0 0;font-size:13px;color:#475569;">
          Quick reply on WhatsApp:
          <a href="https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}" style="color:#E8590C;font-weight:600;">Open WhatsApp Chat</a>
        </p>
      </div>
    </div>
  `;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Sends Email alert via Resend or Nodemailer SMTP.
 */
async function sendEmailAlert(lead: LeadRecord): Promise<void> {
  const provider = (process.env.EMAIL_PROVIDER || "nodemailer").toLowerCase();
  const toEmail = process.env.ALERT_TO_EMAIL || SITE.email;
  const fromEmail = process.env.ALERT_FROM_EMAIL || `Techbird Labs <${SITE.email}>`;
  const subject = `[Techbird Labs] New ${lead.type.toUpperCase()} Lead: ${lead.name} (${lead.phone})`;
  const text = buildLeadSummaryText(lead);
  const html = buildLeadHtml(lead);

  if (provider === "resend" && process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        text,
        html,
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend email error:", errText);
    }
    return;
  }

  // Nodemailer SMTP
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return; // Skip silently in local dev if SMTP credentials aren't set
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: fromEmail,
    to: toEmail,
    replyTo: lead.email || undefined,
    subject,
    text,
    html,
  });
}

/**
 * Sends WhatsApp alert via custom Webhook (Make/Zapier/n8n/Wati) or Meta WhatsApp Cloud API.
 */
async function sendWhatsAppAlert(lead: LeadRecord): Promise<void> {
  const summary = buildLeadSummaryText(lead);

  if (process.env.WHATSAPP_WEBHOOK_URL) {
    await fetch(process.env.WHATSAPP_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.WHATSAPP_WEBHOOK_SECRET
          ? { "x-webhook-secret": process.env.WHATSAPP_WEBHOOK_SECRET }
          : {}),
      },
      body: JSON.stringify({
        event: "new_lead",
        business: SITE.name,
        targetPhone: process.env.WHATSAPP_ALERT_TO || SITE.phoneRaw,
        summary,
        lead,
      }),
    });
    return;
  }

  if (process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID) {
    const to = process.env.WHATSAPP_ALERT_TO || SITE.phoneRaw;
    await fetch(
      `https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { body: summary },
        }),
      }
    );
  }
}

export async function dispatchNewLeadAlerts(lead: LeadRecord): Promise<void> {
  await Promise.allSettled([
    sendEmailAlert(lead).catch((err) => console.error("Email alert failed:", err)),
    sendWhatsAppAlert(lead).catch((err) => console.error("WhatsApp alert failed:", err)),
  ]);
}

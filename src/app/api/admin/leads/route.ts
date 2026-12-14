import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getActiveDbDriverName, listLeads, updateLead } from "@/lib/db";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/types";

function escapeCsvCell(value: string): string {
  const safe = value.replace(/"/g, '""');
  return `"${safe}"`;
}

export async function GET(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "All";
  const format = searchParams.get("format") || "json";

  const leads = await listLeads(status);

  if (format === "csv") {
    const headers = [
      "ID",
      "Created At",
      "Type",
      "Status",
      "Name",
      "Phone",
      "Email",
      "Business Type",
      "Services",
      "Budget Range",
      "Demo Date",
      "Demo Slot",
      "Message",
      "Wizard Summary",
      "Source Page",
      "Notes",
    ];
    const rows = leads.map((l) => [
      l.id,
      l.createdAt,
      l.type,
      l.status,
      l.name,
      l.phone,
      l.email || "",
      l.businessType || "",
      (l.services || []).join(" | "),
      l.budgetRange || "",
      l.preferredDate || "",
      l.preferredSlot || "",
      l.message || "",
      l.wizardSummary || "",
      l.sourcePage || "",
      l.notes || "",
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(","))
      .join("\r\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="techbird-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return NextResponse.json({
    leads,
    dbDriver: getActiveDbDriverName(),
  });
}

export async function PATCH(req: NextRequest) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const id = String(body.id || "").trim();
    if (!id) {
      return NextResponse.json({ error: "Lead id is required." }, { status: 400 });
    }

    const updates: { status?: LeadStatus; notes?: string } = {};
    if (body.status) {
      if (!LEAD_STATUSES.includes(body.status)) {
        return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
      }
      updates.status = body.status;
    }
    if (typeof body.notes === "string") {
      updates.notes = body.notes;
    }

    const updated = await updateLead(id, updates);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, lead: updated });
  } catch (error) {
    console.error("PATCH /api/admin/leads error:", error);
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}

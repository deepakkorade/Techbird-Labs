import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { SITE } from "@/data/site";

export async function GET() {
  try {
    const pdfDoc = await PDFDocument.create();
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const navy = rgb(15 / 255, 55 / 255, 77 / 255);
    const orange = rgb(232 / 255, 89 / 255, 12 / 255);
    const beige = rgb(230 / 255, 214 / 255, 192 / 255);
    const dark = rgb(20 / 255, 33 / 255, 61 / 255);
    const muted = rgb(71 / 255, 85 / 255, 105 / 255);
    const white = rgb(1, 1, 1);

    // Page 1: Overview & Services
    const page1 = pdfDoc.addPage([595, 842]);
    page1.drawRectangle({ x: 0, y: 690, width: 595, height: 152, color: navy });
    page1.drawRectangle({ x: 0, y: 684, width: 595, height: 6, color: orange });

    let drewLogo = false;
    try {
      const logoBytes = await fs.readFile(
        path.join(process.cwd(), "public", "images", "techbird-labs-logo.png")
      );
      const logoImage = await pdfDoc.embedPng(logoBytes);
      const logoDims = logoImage.scale(0.14);
      page1.drawRectangle({
        x: 46,
        y: 774,
        width: logoDims.width + 16,
        height: logoDims.height + 10,
        color: white,
      });
      page1.drawImage(logoImage, {
        x: 54,
        y: 779,
        width: logoDims.width,
        height: logoDims.height,
      });
      drewLogo = true;
    } catch {
      drewLogo = false;
    }

    if (!drewLogo) {
      page1.drawText("TECHBIRD LABS", {
        x: 46,
        y: 790,
        size: 26,
        font: fontBold,
        color: white,
      });
    }
    page1.drawText(SITE.tagline, {
      x: 46,
      y: 752,
      size: 13,
      font: fontBold,
      color: beige,
    });
    page1.drawText(
      `Location: ${SITE.location}   |   Phone / WhatsApp: ${SITE.phoneDisplay}`,
      {
        x: 46,
        y: 728,
        size: 10,
        font: fontReg,
        color: white,
      }
    );
    page1.drawText(`Email: ${SITE.email}   |   Web: ${SITE.website}`, {
      x: 46,
      y: 710,
      size: 10,
      font: fontReg,
      color: white,
    });

    page1.drawText("Our Promise", {
      x: 46,
      y: 644,
      size: 15,
      font: fontBold,
      color: navy,
    });
    page1.drawText(
      "\"We don't just develop software. We understand your business, build solutions around",
      { x: 46, y: 622, size: 11, font: fontReg, color: dark }
    );
    page1.drawText("your needs and grow with you.\"", {
      x: 46,
      y: 606,
      size: 11,
      font: fontReg,
      color: dark,
    });

    page1.drawText("Core Capabilities", {
      x: 46,
      y: 564,
      size: 15,
      font: fontBold,
      color: navy,
    });

    const services = [
      [
        "01. Custom Business Software & ERP",
        "Inventory, Production, CRM, Employee Management (Registration, Attendance, Leave), Billing & Custom ERP for Manufacturing, Schools, Tuition Classes & Construction.",
      ],
      [
        "02. Business Websites & Lead Systems",
        "Fast, mobile-first company profile websites with Local Pune/PCMC SEO, WhatsApp lead triggers, quote forms, and admin dashboards.",
      ],
      [
        "03. Digital Marketing",
        "Google Business Profile ranking, Instagram & Facebook management, YouTube channel growth, and ROI-focused Meta & Google Ads.",
      ],
      [
        "04. Graphic Design & Branding",
        "Company Profiles, Logos, Brand Identity, Brochures, Visiting Cards, Product Catalogues, Social Media Creatives & Presentation Decks.",
      ],
    ];

    let yCursor = 532;
    for (const [heading, desc] of services) {
      page1.drawRectangle({
        x: 46,
        y: yCursor - 56,
        width: 503,
        height: 68,
        color: rgb(248 / 255, 250 / 255, 252 / 255),
        borderColor: beige,
        borderWidth: 1,
      });
      page1.drawText(heading, { x: 60, y: yCursor - 8, size: 12, font: fontBold, color: orange });
      const words = desc.split(" ");
      let line = "";
      let lineY = yCursor - 26;
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (test.length > 82) {
          page1.drawText(line, { x: 60, y: lineY, size: 10, font: fontReg, color: dark });
          line = word;
          lineY -= 14;
        } else {
          line = test;
        }
      }
      if (line) {
        page1.drawText(line, { x: 60, y: lineY, size: 10, font: fontReg, color: dark });
      }
      yCursor -= 86;
    }

    page1.drawText("Industries We Serve Across Pune & PCMC", {
      x: 46,
      y: 170,
      size: 14,
      font: fontBold,
      color: navy,
    });
    page1.drawText(
      "Mechanical & Manufacturing  •  Schools  •  Tuition Classes  •  Construction",
      { x: 46, y: 146, size: 10.5, font: fontReg, color: dark }
    );
    page1.drawText(
      "Clinics & Dental  •  Laundry  •  Retail  •  Traders  •  Service Businesses  •  Hotels & Lodging (Booking)",
      { x: 46, y: 128, size: 10, font: fontReg, color: dark }
    );

    page1.drawText("Page 1 of 2  •  Techbird Labs Company Profile", {
      x: 46,
      y: 40,
      size: 9,
      font: fontReg,
      color: muted,
    });

    // Page 2: 9-Step Sample-First Process & Contact
    const page2 = pdfDoc.addPage([595, 842]);
    page2.drawRectangle({ x: 0, y: 760, width: 595, height: 82, color: navy });
    page2.drawText("How We Work — Our 9-Step Sample-First Process", {
      x: 46,
      y: 792,
      size: 18,
      font: fontBold,
      color: white,
    });

    const steps = [
      "01. Understand Your Business — Listen to your daily workflow before coding.",
      "02. Dedicated WhatsApp Group — Direct, fast daily communication.",
      "03. Initial Draft & Sample — See a clickable prototype before full build.",
      "04. Client Presentation — Walkthrough with your daily operating team.",
      "05. Requirement Refinement — Adjust fields, receipts, and reports.",
      "06. Finalize Scope & Plan — Clear milestones & transparent investment.",
      "07. Software Development (SDLC) — Clean database, QA & security checks.",
      "08. Go Live & Deployment — Smooth launch with master data import.",
      "09. Training, Follow-ups & Support — Staff training & ongoing support.",
    ];

    let stepY = 716;
    for (const step of steps) {
      page2.drawText(step, { x: 46, y: stepY, size: 11, font: fontReg, color: dark });
      stepY -= 32;
    }

    page2.drawRectangle({ x: 46, y: 260, width: 503, height: 120, color: beige });
    page2.drawText("Ready to See a Sample Built Around Your Business?", {
      x: 68,
      y: 344,
      size: 15,
      font: fontBold,
      color: navy,
    });
    page2.drawText(`Call / WhatsApp: ${SITE.phoneDisplay}`, {
      x: 68,
      y: 318,
      size: 12,
      font: fontBold,
      color: orange,
    });
    page2.drawText(`Email: ${SITE.email}   |   Website: https://${SITE.website}`, {
      x: 68,
      y: 296,
      size: 10.5,
      font: fontReg,
      color: dark,
    });
    page2.drawText(`Serving ${SITE.location}   •   ${SITE.workingHours}`, {
      x: 68,
      y: 278,
      size: 10,
      font: fontReg,
      color: muted,
    });

    page2.drawText("Page 2 of 2  •  Techbird Labs Company Profile", {
      x: 46,
      y: 40,
      size: 9,
      font: fontReg,
      color: muted,
    });

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Techbird-Labs-Company-Profile.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("GET /api/brochure/pdf error:", error);
    return NextResponse.json({ error: "Failed to generate PDF." }, { status: 500 });
  }
}

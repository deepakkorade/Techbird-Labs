export interface CoreServiceCard {
  number: string;
  title: string;
  shortDesc: string;
  href: string;
  icon: "gear" | "chart" | "pen" | "globe";
  highlights: string[];
}

export const CORE_SERVICES: CoreServiceCard[] = [
  {
    number: "01",
    title: "Software Solutions",
    shortDesc:
      "Custom ERP, inventory, billing, attendance, CRM, and industry software built specifically around your daily workflow.",
    href: "/software-solutions",
    icon: "gear",
    highlights: ["Manufacturing & ERP", "Schools & Tuition", "Construction & Sites"],
  },
  {
    number: "02",
    title: "Digital Marketing",
    shortDesc:
      "Local visibility, Google Business Profile ranking, Meta & Google Ads, and social media management that drive real enquiries.",
    href: "/digital-marketing",
    icon: "chart",
    highlights: ["Google Business Profile", "Meta & Google Ads", "Instagram & YouTube"],
  },
  {
    number: "03",
    title: "Graphic Design & Branding",
    shortDesc:
      "Company profiles, logos, product catalogues, visiting cards, and social media creatives that make local brands look established.",
    href: "/graphic-design",
    icon: "pen",
    highlights: ["Company Profiles & Logos", "Brochures & Catalogues", "Social Creatives"],
  },
  {
    number: "04",
    title: "Business Websites",
    shortDesc:
      "Fast, mobile-first company websites and enquiry funnels built to convert local Pune & PCMC visitors into WhatsApp & call leads.",
    href: "/software-solutions#business-websites",
    icon: "globe",
    highlights: ["SEO-Ready Pages", "WhatsApp & Quote Forms", "Admin Lead Tracking"],
  },
];

export interface SoftwareDomainSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: "gear" | "graduation" | "helmet" | "globe" | "hotel";
  description: string;
  modules: {
    name: string;
    details: string;
    points: string[];
  }[];
}

export const SOFTWARE_SECTIONS: SoftwareDomainSection[] = [
  {
    id: "manufacturing",
    number: "01",
    title: "Mechanical & Manufacturing",
    subtitle: "Built for workshops, fabrication units, MIDC plants & mid-size factories",
    icon: "gear",
    description:
      "Replace scattered Excel sheets and paper job cards with a unified system covering stock, shop-floor production, staff attendance, and client follow-ups.",
    modules: [
      {
        name: "Inventory Management",
        details: "Track raw material, WIP, finished goods, minimum stock alerts, and vendor inward/outward challans.",
        points: ["Batch & inward GRN logs", "Low-stock WhatsApp/email alerts", "Multi-store stock transfer"],
      },
      {
        name: "Production Tracking",
        details: "Monitor job orders, BOM consumption, machine/shift output, and pending dispatch timelines.",
        points: ["Bill of Materials (BOM)", "Job card & stage progress", "Rejection & wastage logs"],
      },
      {
        name: "CRM & Quotations",
        details: "Manage buyer enquiries, revision quotes, PO status, and timely follow-up reminders.",
        points: ["PDF quotation generator", "Follow-up due alerts", "Customer order history"],
      },
      {
        name: "Employee Management",
        details: "Complete staff registration, daily/shift attendance, leave approvals, and overtime records.",
        points: ["Employee registration & KYC", "Attendance & shift logs", "Leave balance & approvals"],
      },
      {
        name: "Custom ERP",
        details: "End-to-end connected workflows combining purchase, sales, dispatch, accounts summary, and management dashboards.",
        points: ["Role-based staff access", "GST-ready invoicing exports", "Owner daily summary view"],
      },
      {
        name: "Custom Software",
        details: "Have a unique quality-check register or vendor portal requirement? We build modules from scratch.",
        points: ["Tailored to your exact format", "Barcode / QR label support", "Excel & Tally data exports"],
      },
    ],
  },
  {
    id: "education",
    number: "02",
    title: "Education: Schools & Tuition Classes",
    subtitle: "Separate dedicated workflows for full schools and coaching/tuition institutes",
    icon: "graduation",
    description:
      "Save hours of administrative paperwork every week while keeping parents informed automatically on fees, attendance, and test performance.",
    modules: [
      {
        name: "School Management System",
        details: "Structured for primary, secondary, and junior colleges across Pune & PCMC.",
        points: [
          "Admissions & enquiry register with student documents",
          "Daily class-wise attendance & parent absence alerts",
          "Fee structures, concessions, pending dues & instant PDF receipts",
          "Exam marks entry, grade calculation & printable report cards",
        ],
      },
      {
        name: "Tuition & Coaching Class Software",
        details: "Fast, lightweight management tailored for coaching centres and multi-batch tutors.",
        points: [
          "Batch & timetable scheduling across subjects",
          "Quick daily attendance with automated parent SMS/WhatsApp summary",
          "Installment tracking & automated fee reminder schedules",
          "Weekly/monthly test marks, rank lists & progress reports",
        ],
      },
    ],
  },
  {
    id: "construction",
    number: "03",
    title: "Construction & Contracting",
    subtitle: "Control site materials, labour payouts, client quotations, and project margins",
    icon: "helmet",
    description:
      "Built for builders, civil contractors, interior contractors, and infra vendors managing multiple active sites at once.",
    modules: [
      {
        name: "Project & Site Tracking",
        details: "Track milestone progress, site photos, work orders, and stage-wise completion across every location.",
        points: ["Multi-site dashboard", "Stage & checklist updates", "Supervisor daily site logs"],
      },
      {
        name: "Material & Stock",
        details: "Monitor cement, steel, tiles, and hardware purchases, site transfers, and vendor challans.",
        points: ["Site-wise stock balance", "Vendor PO & inward tracking", "Pilferage & excess usage check"],
      },
      {
        name: "Labour Attendance & Payments",
        details: "Record daily muster rolls, contractor/thekedar advances, weekly kharchi, and final settlements.",
        points: ["Daily muster & overtime", "Advance & kharchi ledger", "Weekly payout summary sheets"],
      },
      {
        name: "Quotations, Billing & Expenses",
        details: "Prepare clean BOQ/itemized quotations, track RA bills, and log petty site expenses.",
        points: ["Itemized BOQ quotations", "Client billing & payment due", "Site-wise profit vs expense view"],
      },
    ],
  },
  {
    id: "business-websites",
    number: "04",
    title: "Business Websites & Enquiry Systems",
    subtitle: "High-trust online presence built to turn local searches into calls and WhatsApp leads",
    icon: "globe",
    description:
      "Not a generic template—your website is structured around your services, local Pune/PCMC SEO, instant WhatsApp engagement, and an enquiry dashboard.",
    modules: [
      {
        name: "Company Profile Websites",
        details: "Showcase your infrastructure, machinery, team, certifications, and downloadable brochure.",
        points: ["Mobile-first responsive design", "Fast Lighthouse 90+ speed", "Local Pune/PCMC SEO setup"],
      },
      {
        name: "Enquiry & Lead Systems",
        details: "Smart quote forms, demo booking slots, WhatsApp pre-filled triggers, and lead tracking dashboard.",
        points: ["Instant email & WhatsApp alerts", "Spam-protected lead forms", "Admin dashboard to track follow-ups"],
      },
    ],
  },
  {
    id: "hospitality",
    number: "05",
    title: "Hotels, Resorts & Lodging (Stay + Dining)",
    subtitle: "Complete Lodging & Boarding software + direct Online Booking Website",
    icon: "hotel",
    description:
      "Built for hotels, resorts, lodges, and farmstays that offer both rooms to stay and restaurant/dining services—combining front-desk operations with your own online booking website.",
    modules: [
      {
        name: "Online Booking Website",
        details: "Showcase rooms, amenities, tariff plans, and let guests book rooms or tables directly online.",
        points: ["Live room availability & booking form", "Instant WhatsApp & email confirmation", "Zero third-party OTA commission"],
      },
      {
        name: "Room & Front-Desk Management",
        details: "Visual room calendar, fast guest check-in/out, ID KYC uploads, and housekeeping status.",
        points: ["Room board (Vacant / Occupied / Cleaning)", "Hourly, daily & weekend tariff plans", "Single & group booking folios"],
      },
      {
        name: "Restaurant, KOT & Room Service",
        details: "Handle dine-in tables, kitchen order tickets (KOT), and add meal bills straight to room checkout.",
        points: ["Table & room-service KOT printing", "Combined stay + food GST invoice", "Kitchen raw material & daily cash tally"],
      },
    ],
  },
];

export interface DigitalMarketingChannel {
  number: string;
  title: string;
  summary: string;
  bullets: string[];
  badge: string;
}

export const DIGITAL_MARKETING_CHANNELS: DigitalMarketingChannel[] = [
  {
    number: "01",
    title: "Google Business Profile",
    summary: "Rank higher when local customers in Pune & PCMC search for your service nearby.",
    badge: "Local Map SEO",
    bullets: [
      "Complete profile setup, categories & service area optimization",
      "Weekly posts, product/service catalogue & geo-tagged updates",
      "Review generation workflow & professional reply templates",
      "Monthly call, direction & search keyword insights",
    ],
  },
  {
    number: "02",
    title: "Instagram Marketing",
    summary: "Build local brand familiarity and showcase real work, products, and client wins.",
    badge: "Visual Branding",
    bullets: [
      "Content calendar tailored to your local audience (English / Marathi)",
      "Reels scripting & short-form video creative direction",
      "Consistent grid aesthetic, highlights & bio link funnel",
      "DM & WhatsApp enquiry call-to-action integration",
    ],
  },
  {
    number: "03",
    title: "Facebook Page Management",
    summary: "Reach local families, B2B buyers, and community groups across Pune & Maharashtra.",
    badge: "Community Reach",
    bullets: [
      "Professional page branding, services tab & WhatsApp button",
      "Regular informative posts, festival creatives & offer updates",
      "Local community & industry relevance storytelling",
      "Cross-channel syncing with Instagram & Meta Ads",
    ],
  },
  {
    number: "04",
    title: "YouTube Channel Growth",
    summary: "Educate buyers with product demos, factory walkthroughs, and client explainers.",
    badge: "Video Authority",
    bullets: [
      "Channel branding, playlists & keyword-rich video descriptions",
      "YouTube Shorts & explainer thumbnail design",
      "Product walkthrough & testimonial video structuring",
      "Lead capture links in descriptions & pinned comments",
    ],
  },
  {
    number: "05",
    title: "Meta Ads (Facebook & Instagram)",
    summary: "Targeted local lead generation campaigns focused on cost-per-enquiry, not vanity likes.",
    badge: "Paid Lead Gen",
    bullets: [
      "Hyper-local Pune / PCMC radius & interest audience targeting",
      "Instant Lead Forms & Click-to-WhatsApp ad campaigns",
      "A/B testing of ad creatives, Marathi/English copy & hooks",
      "Weekly lead quality tracking & ROAS/CPL optimization",
    ],
  },
  {
    number: "06",
    title: "Google Ads (Search & Local)",
    summary: "Capture high-intent customers actively searching to buy or book right now.",
    badge: "High-Intent Leads",
    bullets: [
      "High-intent local keyword research & negative keyword filtering",
      "Conversion-focused landing pages & call extensions",
      "Form submit, phone click & WhatsApp conversion tracking",
      "Transparent monthly spend & cost-per-lead reporting",
    ],
  },
];

export interface DesignDeliverable {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const GRAPHIC_DESIGN_SERVICES: DesignDeliverable[] = [
  {
    number: "01",
    title: "Company Profile Design",
    description: "Persuasive multi-page print & PDF profiles for B2B pitches, vendor registration, and tenders.",
    deliverables: ["Print-ready CMYK PDF", "Digital WhatsApp-friendly compressed PDF"],
  },
  {
    number: "02",
    title: "Logo Design",
    description: "Memorable, scalable vector marks engineered to look sharp on signboards, uniforms, and apps.",
    deliverables: ["Primary & icon variations", "SVG, PNG, PDF & AI/source files"],
  },
  {
    number: "03",
    title: "Brand Identity System",
    description: "Cohesive colour palette, typography rules, letterhead, envelopes, and brand guidelines.",
    deliverables: ["Brand style sheet", "Stationery & digital templates"],
  },
  {
    number: "04",
    title: "Brochure Design",
    description: "Bi-fold, tri-fold, and multi-page service brochures structured for quick reading at exhibitions & visits.",
    deliverables: ["Bi-fold / Tri-fold layouts", "Print bleed & digital share versions"],
  },
  {
    number: "05",
    title: "Visiting Card Design",
    description: "Clean, high-contrast business cards with QR codes linking directly to WhatsApp or Google Maps.",
    deliverables: ["Front & back print files", "Scannable vCard / WhatsApp QR"],
  },
  {
    number: "06",
    title: "Product Catalogue",
    description: "Organized SKU tables, technical specs, and clean product grids for distributors & manufacturers.",
    deliverables: ["Indexed SKU layout", "Interactive clickable PDF option"],
  },
  {
    number: "07",
    title: "Social Media Creatives",
    description: "Consistent promotional posts, festival wishes, hiring banners, and carousel templates.",
    deliverables: ["Instagram/Facebook post sizes", "Reel covers & story templates"],
  },
  {
    number: "08",
    title: "Presentation Design",
    description: "Boardroom-ready sales decks, investor pitch slides, and corporate training presentations.",
    deliverables: ["Editable PowerPoint / Google Slides", "PDF handout export"],
  },
];

export interface DesignGalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
  specs: string;
}

export const DESIGN_GALLERY: DesignGalleryItem[] = [
  {
    id: "company-profile",
    title: "B2B Manufacturing Company Profile (Sample)",
    category: "Company Profile",
    image: "/images/design/company-profile-sample.svg",
    caption: "Placeholder layout showing cover hierarchy, capability matrix, and machinery highlights.",
    specs: "12-Page A4 • Print & WhatsApp PDF",
  },
  {
    id: "brand-identity",
    title: "Logo & Brand Identity Grid (Sample)",
    category: "Logo & Identity",
    image: "/images/design/brand-identity-sample.svg",
    caption: "Placeholder brand sheet displaying primary mark, colour swatches, and visiting card mockup.",
    specs: "Vector SVG/AI • Brand Guidelines",
  },
  {
    id: "product-catalogue",
    title: "Industrial Product Catalogue (Sample)",
    category: "Product Catalogue",
    image: "/images/design/product-catalogue-sample.svg",
    caption: "Placeholder distributor catalogue featuring clear part codes, dimensions, and order CTA.",
    specs: "24-Page Catalogue • Interactive PDF",
  },
  {
    id: "social-creatives",
    title: "Social Media & Festival Creative Kit (Sample)",
    category: "Social Media",
    image: "/images/design/social-creatives-sample.svg",
    caption: "Placeholder campaign grid designed for local Pune/PCMC service and retail brands.",
    specs: "1080×1080 & 1080×1920 • Editable Templates",
  },
];

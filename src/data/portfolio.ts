export interface CaseStudyPlaceholder {
  id: string;
  number: string;
  title: string;
  category: string;
  clientPlaceholder: string;
  problem: string;
  solution: string;
  resultPlaceholder: string;
  techUsed: string[];
  previewImage: string;
}

/**
 * Portfolio / Case Study placeholders.
 * NOTE: No invented client names or fabricated metrics—clearly marked placeholders
 * ready for the business owner to replace with verified project details.
 */
export const PORTFOLIO_CASE_STUDIES: CaseStudyPlaceholder[] = [
  {
    id: "manufacturing-erp-sample",
    number: "01",
    title: "Custom Inventory, Production & Attendance Portal",
    category: "Mechanical / Manufacturing",
    clientPlaceholder: "[Client Placeholder — Mid-Size Fabrication Unit, Bhosari MIDC]",
    problem:
      "Raw material stock, daily job cards, and worker shift attendance were tracked in separate paper registers and spreadsheets, causing dispatch delays.",
    solution:
      "Built a unified web-based ERP covering inward GRN stock, BOM job tracking, employee registration/attendance/leave, and quotation-to-invoice workflows.",
    resultPlaceholder: "[Verified Result Placeholder — e.g., Replace with measured hours saved or dispatch accuracy after deployment]",
    techUsed: ["Next.js", "TypeScript", "Node.js API", "MySQL", "Tailwind CSS"],
    previewImage: "/images/prototypes/manufacturing-erp.svg",
  },
  {
    id: "school-tuition-sample",
    number: "02",
    title: "School & Coaching Admissions, Fees & Report Card System",
    category: "Education",
    clientPlaceholder: "[Client Placeholder — Local School / Coaching Institute, PCMC]",
    problem:
      "Manual receipt books, fragmented attendance registers, and time-consuming term report card preparation created heavy admin workload.",
    solution:
      "Delivered a role-based portal for admissions, 1-click attendance, automated installment fee reminders, instant PDF receipts, and custom report cards.",
    resultPlaceholder: "[Verified Result Placeholder — e.g., Replace with actual fee collection turnaround or admin time saved]",
    techUsed: ["Next.js", "TypeScript", "MongoDB", "PDF Generation", "WhatsApp Alerts"],
    previewImage: "/images/prototypes/education-portal.svg",
  },
  {
    id: "construction-site-sample",
    number: "03",
    title: "Multi-Site Construction Material, Labour & Billing Tracker",
    category: "Construction",
    clientPlaceholder: "[Client Placeholder — Civil & Interior Contractor, Pune]",
    problem:
      "Supervisors tracked labour muster and material consumption on WhatsApp chats, making weekly payouts and site-wise expense tallying error-prone.",
    solution:
      "Created a mobile-first site app for daily labour attendance, advances, material inward/stock, BOQ quotations, RA billing, and site expense summaries.",
    resultPlaceholder: "[Verified Result Placeholder — e.g., Replace with real cost visibility or payout speed improvements]",
    techUsed: ["Next.js", "Tailwind CSS", "Node.js", "MySQL", "Role-Based Auth"],
    previewImage: "/images/prototypes/construction-tracker.svg",
  },
  {
    id: "growth-website-marketing-sample",
    number: "04",
    title: "Business Website, Brand Profile & Local Lead Engine",
    category: "Websites, Marketing & Branding",
    clientPlaceholder: "[Client Placeholder — Local B2B Service / Clinic, Pune]",
    problem:
      "Outdated brochure website had slow mobile load times, weak Google Business visibility, and no structured enquiry tracking.",
    solution:
      "Redesigned brand identity, company profile PDF, fast SEO-optimized Next.js website, WhatsApp quote funnel, and Google Business Profile optimization.",
    resultPlaceholder: "[Verified Result Placeholder — e.g., Replace with verified monthly calls / form enquiries]",
    techUsed: ["Next.js App Router", "Local SEO Schema", "Google Analytics 4", "Brand Design"],
    previewImage: "/images/prototypes/business-website.svg",
  },
  {
    id: "hotel-lodging-booking-sample",
    number: "05",
    title: "Hotel, Lodging & Restaurant Software + Direct Online Booking Website",
    category: "Hotels, Resorts & Lodging",
    clientPlaceholder: "[Client Placeholder — Highway Hotel, Lodge & Family Restaurant, Pune / PCMC]",
    problem:
      "Room bookings were tracked in paper registers, dining/room-service food bills were often missed at checkout, and third-party portals took heavy commissions.",
    solution:
      "Built a combined Front-Desk + KOT Restaurant software alongside a direct online booking website where guests view rooms, check tariffs, and book rooms or tables with instant WhatsApp confirmation.",
    resultPlaceholder: "[Verified Result Placeholder — e.g., Replace with direct online bookings or faster checkout billing]",
    techUsed: ["Next.js", "TypeScript", "Booking Calendar", "KOT & GST Billing", "WhatsApp Alerts"],
    previewImage: "/images/prototypes/hospitality-booking.svg",
  },
];

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  author: string;
  business: string;
  service: string;
}

export const TESTIMONIALS: TestimonialPlaceholder[] = [
  {
    id: "t1",
    quote:
      "[Client Testimonial Placeholder — Add a real quote from a Pune/PCMC manufacturing or trading client about how seeing the prototype early helped their team adopt the software.]",
    author: "[Client Name Placeholder]",
    business: "[Manufacturing / Trading Business, PCMC]",
    service: "Custom ERP & Inventory",
  },
  {
    id: "t2",
    quote:
      "[Client Testimonial Placeholder — Add a real quote from a school principal or coaching director about fee receipts, attendance, and parent communication.]",
    author: "[Director / Principal Name Placeholder]",
    business: "[School / Coaching Institute, Pune]",
    service: "Education Management System",
  },
  {
    id: "t3",
    quote:
      "[Client Testimonial Placeholder — Add a real quote from a local business owner regarding Techbird Labs' dedicated WhatsApp group and quick post-launch support.]",
    author: "[Business Owner Name Placeholder]",
    business: "[Local Service / Clinic / Retail, Pune]",
    service: "Business Website & Digital Marketing",
  },
];

export interface TeamMemberPlaceholder {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const TEAM_MEMBERS: TeamMemberPlaceholder[] = [
  {
    id: "tm1",
    name: "[Founder / Lead Architect Name]",
    role: "Product Strategy & Custom Software",
    bio: "Placeholder bio: Leads client discovery sessions in Pune/PCMC, workflow mapping, and sample prototype design.",
    initials: "TL",
  },
  {
    id: "tm2",
    name: "[Full-Stack Engineering Lead]",
    role: "Web Apps, Databases & Cloud",
    bio: "Placeholder bio: Architects reliable Next.js, Node.js, MySQL/MongoDB systems and smooth deployment.",
    initials: "EN",
  },
  {
    id: "tm3",
    name: "[Digital Marketing & Brand Lead]",
    role: "Local SEO, Ads & Graphic Design",
    bio: "Placeholder bio: Manages Google Business Profiles, Meta/Google Ads, company profiles, and visual brand kits.",
    initials: "DM",
  },
];

export interface FaqItem {
  category: string;
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    category: "Process & Pricing",
    q: "What does 'See a sample before development' mean?",
    a: "Before asking you to commit to full software development, we first understand your daily workflow and create an initial clickable draft or sample screen layout. Your team reviews it, requests adjustments, and approves the flow before full coding begins.",
  },
  {
    category: "Process & Pricing",
    q: "How much does custom business software or a website cost?",
    a: "Pricing depends on the modules and integrations you need. Business websites typically start lean, while multi-module ERP or industry software is quoted transparently in milestones after our initial requirement call. Every quote is fixed-scope with no hidden surprises.",
  },
  {
    category: "Support & Location",
    q: "Do you work with businesses in Pune and Pimpri-Chinchwad (PCMC) in person?",
    a: "Yes! We are based in Pune / PCMC, Maharashtra, and happily conduct on-site discovery meetings, workflow walkthroughs, and staff training sessions across Pune, PCMC, Chakan, Bhosari, Hinjewadi, and nearby industrial belts.",
  },
  {
    category: "Communication",
    q: "How do we communicate during the project?",
    a: "Right at Step 02, we create a dedicated WhatsApp group with you and the core Techbird Labs team. You get direct updates, screen previews, and quick replies without waiting on email ticket queues.",
  },
  {
    category: "Technology & Ownership",
    q: "Do we own our data and is it backed up safely?",
    a: "Yes, your business data belongs strictly to you. We build on reliable cloud databases (MySQL / MongoDB) with structured backups, SSL encryption, and role-based user access.",
  },
  {
    category: "Marketing & Design",
    q: "Can we hire Techbird Labs only for Digital Marketing or Graphic Design without software?",
    a: "Absolutely. Many local businesses start with a Company Profile PDF, Logo, Google Business Profile optimization, or Meta/Google Lead Ads, and expand into software later.",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-local-businesses-need-sample-first-software",
    title: "Why Seeing a Sample Before Software Development Saves Small Businesses Lakhs",
    excerpt:
      "Most off-the-shelf software fails because staff refuse to use complicated screens. Here is how our sample-first approach avoids costly rework.",
    category: "Software Strategy",
    readTime: "4 min read",
    publishedAt: "2026-12-01",
    content: [
      "Small and mid-size business owners in Pune and PCMC often tell us the same story: they bought an expensive ready-made software license, used 10% of its features for two months, and eventually went back to Excel and WhatsApp.",
      "The issue is rarely that the team dislikes technology. The real problem is that generic software forces your billing clerk, site supervisor, or receptionist to follow someone else's workflow.",
      "At Techbird Labs, we follow a strict rule: understand the business first, build an initial draft and sample screen early, and present it to the actual staff who will use it daily. Only when your team confirms that the screens match their real work do we lock the scope and start full SDLC development.",
      "Result: faster staff adoption, cleaner data from day one, and zero wasted budget on unused modules.",
    ],
  },
  {
    slug: "google-business-profile-checklist-pune-pcmc",
    title: "Google Business Profile Checklist for Pune & PCMC Local Businesses",
    excerpt:
      "Practical steps to show up in local 'near me' Google Maps searches across Pimpri-Chinchwad, Wakad, Baner, Bhosari, and Kothrud.",
    category: "Digital Marketing",
    readTime: "5 min read",
    publishedAt: "2026-11-20",
    content: [
      "When a local customer searches for a dental clinic, fabrication vendor, coaching class, or contractor in Pune or PCMC, the Google Map 3-pack gets the majority of phone calls.",
      "Start with exact category selection: choose the most accurate primary category and add all secondary services with clear descriptions mentioning your service areas.",
      "Upload genuine photos of your office, team, machinery, or storefront regularly rather than stock photos. Combine this with weekly Google Updates and a simple post-service WhatsApp link asking happy clients for a Google review.",
      "Finally, connect your profile to a fast, mobile-friendly website with click-to-call and WhatsApp buttons so visitors convert immediately.",
    ],
  },
  {
    slug: "excel-vs-custom-erp-when-to-upgrade",
    title: "Excel vs Custom ERP: 5 Signs Your Manufacturing or Trading Unit Has Outgrown Spreadsheets",
    excerpt:
      "Spreadsheets are great when starting out—until stock mismatches, version confusion, and missed payment follow-ups start costing money.",
    category: "Manufacturing & Trading",
    readTime: "4 min read",
    publishedAt: "2026-11-05",
    content: [
      "Almost every growing workshop or distributorship starts on Excel. It is flexible and familiar. However, as orders and staff grow, spreadsheets begin to break silently.",
      "Five clear signs it is time to move to a custom system: (1) Two staff members edit different copies of the same stock sheet, (2) You cannot tell exact raw material availability without walking to the store room, (3) Quotation revisions take hours, (4) Payment follow-ups depend on someone's memory, and (5) You want daily totals on your phone without calling the office.",
      "Moving to custom software doesn't mean losing simplicity—we design clean dashboards around the exact columns and reports you already understand.",
    ],
  },
];

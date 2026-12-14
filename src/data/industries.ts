export interface IndustryData {
  slug: string;
  name: string;
  shortLabel: string;
  icon: "stethoscope" | "shirt" | "shop" | "briefcase" | "truck" | "graduation" | "book" | "helmet" | "hotel";
  heroSubtitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  painPoints: string[];
  features: {
    title: string;
    description: string;
  }[];
  howItWorksSummary: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  ctaHeading: string;
}

export const INDUSTRIES: IndustryData[] = [
  {
    slug: "clinics-dental",
    name: "Clinics & Dental",
    shortLabel: "Clinics & Dental",
    icon: "stethoscope",
    heroSubtitle:
      "Organize appointments, patient visit history, dental treatment plans, and WhatsApp follow-up reminders without bulky hospital software.",
    seoTitle: "Clinic & Dental Practice Management Software in Pune & PCMC | Techbird Labs",
    seoDescription:
      "Custom clinic and dental management software in Pune & PCMC. Patient records, appointment queues, treatment billing, and WhatsApp reminders built around your practice.",
    keywords: [
      "dental clinic software Pune",
      "clinic management software PCMC",
      "patient appointment system Pune",
    ],
    painPoints: [
      "Paper patient files getting misplaced or taking minutes to pull up at reception",
      "Patients forgetting follow-up root canal, aligner, or check-up appointments",
      "No clear view of pending treatment balances across multi-visit procedures",
      "Manual daily collection tallying at closing time",
    ],
    features: [
      {
        title: "Digital Patient & Case History",
        description: "Search patients by phone number in 2 seconds with past visits, notes, and X-ray/file attachments.",
      },
      {
        title: "Queue & Appointment Calendar",
        description: "Manage walk-ins and scheduled slots across one or multiple doctors cleanly.",
      },
      {
        title: "Treatment Plans & Installment Billing",
        description: "Track multi-sitting procedures, advances received, pending balances, and PDF receipts.",
      },
      {
        title: "Automated WhatsApp Reminders",
        description: "Send appointment confirmations and 6-month recall reminders directly to patients.",
      },
    ],
    howItWorksSummary: [
      "We map your reception & consultation flow in 30 minutes.",
      "We show you a sample patient screen before coding.",
      "We migrate your current patient list and train your reception staff.",
    ],
    faqs: [
      {
        q: "Can multiple doctors and a receptionist use it at the same time?",
        a: "Yes. Role-based logins allow reception to manage queues and billing while doctors update clinical notes simultaneously.",
      },
      {
        q: "Can we attach dental X-rays or lab reports to patient profiles?",
        a: "Yes, images and PDF reports can be uploaded and viewed right inside the patient visit timeline.",
      },
    ],
    ctaHeading: "Want to see a sample clinic dashboard tailored for your practice?",
  },
  {
    slug: "laundry-dry-cleaning",
    name: "Laundry & Dry Cleaning",
    shortLabel: "Laundry",
    icon: "shirt",
    heroSubtitle:
      "Tag every garment, track wash-to-iron stages, manage pickup & delivery riders, and notify customers automatically when clothes are ready.",
    seoTitle: "Laundry & Dry Cleaning Software in Pune | Garment Tagging & Billing | Techbird Labs",
    seoDescription:
      "Custom laundry and dry cleaning software in Pune & PCMC. Garment tagging, order tracking, pickup/delivery logs, and WhatsApp ready alerts.",
    keywords: [
      "laundry management software Pune",
      "dry cleaning POS PCMC",
      "garment tracking software Maharashtra",
    ],
    painPoints: [
      "Garment mix-ups between walk-in orders and apartment pickup customers",
      "Customers calling repeatedly to ask if their clothes are ready for pickup",
      "Difficulty tracking pending payments on monthly subscription or per-kg plans",
      "No tracking across washing, spotting, ironing, and packing stages",
    ],
    features: [
      {
        title: "Fast Order & Garment Tagging",
        description: "Generate order numbers, garment count tags, and wash-care instructions in seconds.",
      },
      {
        title: "Stage-by-Stage Processing Board",
        description: "Know whether an order is in Washing, Dry Clean, Ironing, Ready, or Out for Delivery.",
      },
      {
        title: "Pickup & Delivery Schedule",
        description: "Assign society pickups and doorstep deliveries with live payment collection status.",
      },
      {
        title: "WhatsApp Ready & Bill Alerts",
        description: "Send digital order receipts and automatic 'Order Ready' alerts to reduce front-desk calls.",
      },
    ],
    howItWorksSummary: [
      "We review your rate card (per piece, per kg, express, dry clean).",
      "We build a prototype tailored to your counter & rider workflow.",
      "We launch with thermal receipt printing & staff training.",
    ],
    faqs: [
      {
        q: "Does it support both per-kg laundry and per-piece dry cleaning?",
        a: "Yes, you can configure flexible rate cards for per-kg wash & fold, steam iron, and dry-cleaning items.",
      },
      {
        q: "Can we manage monthly subscription customers?",
        a: "Yes, prepaid packages, weight balances, and monthly billing cycles can all be tracked.",
      },
    ],
    ctaHeading: "Streamline your laundry counter and delivery routes.",
  },
  {
    slug: "retail-shops",
    name: "Retail Shops",
    shortLabel: "Retail",
    icon: "shop",
    heroSubtitle:
      "Simple inventory, fast counter billing, supplier purchase tracking, and customer loyalty insights built for local Pune & PCMC retailers.",
    seoTitle: "Retail Shop Billing & Inventory Software in Pune & PCMC | Techbird Labs",
    seoDescription:
      "Custom retail shop software in Pune & PCMC for hardware, electronics, apparel, and specialty stores. Fast billing, stock alerts, and GST reports.",
    keywords: [
      "retail billing software Pune",
      "inventory software for shop PCMC",
      "custom POS software Pune",
    ],
    painPoints: [
      "Running out of fast-moving items while slow stock sits unnoticed on shelves",
      "Manual price lookups or mismatched Excel price lists at the counter",
      "Hours spent at month-end matching purchase bills and sales GST totals",
      "No record of repeat customers for festival offers or warranty checks",
    ],
    features: [
      {
        title: "Quick Billing & Barcode Support",
        description: "Bill walk-in customers fast with thermal or A4 GST invoice printing and WhatsApp bill sharing.",
      },
      {
        title: "Live Stock & Reorder Alerts",
        description: "See exact stock value, fast-moving items, and low-stock notifications before you run dry.",
      },
      {
        title: "Supplier & Udhar / Credit Ledger",
        description: "Track vendor purchase bills, due dates, and customer credit balances clearly.",
      },
      {
        title: "Daily Cash & UPI Tally",
        description: "Close your counter in 5 minutes with separate Cash, UPI, and Card collection totals.",
      },
    ],
    howItWorksSummary: [
      "We study your product variants (size, brand, warranty, GST slabs).",
      "You test a sample billing & stock screen with your own items.",
      "We import your existing item sheet and train your counter staff.",
    ],
    faqs: [
      {
        q: "Will it work if we have multiple branches in Pune and PCMC?",
        a: "Yes, multi-branch stock visibility and centralized owner reporting can be built in from day one.",
      },
      {
        q: "Can we export reports for our CA?",
        a: "Yes, GSTR-ready sales and purchase summaries export cleanly to Excel/CSV.",
      },
    ],
    ctaHeading: "See how fast your retail counter & stock can run.",
  },
  {
    slug: "service-businesses",
    name: "Service Businesses",
    shortLabel: "Service Businesses",
    icon: "briefcase",
    heroSubtitle:
      "Manage AMC contracts, technician field visits, job tickets, quotations, and repeat service reminders in one place.",
    seoTitle: "Service Business & AMC Management Software in Pune | Techbird Labs",
    seoDescription:
      "Software for AC, RO, CCTV, elevator, pest control, and local service businesses in Pune & PCMC. Track jobs, AMCs, technicians, and invoices.",
    keywords: [
      "AMC management software Pune",
      "field service software PCMC",
      "service business CRM Pune",
    ],
    painPoints: [
      "Forgetting AMC renewal dates and losing recurring revenue",
      "Technicians calling the office for customer addresses, history, and spare parts",
      "Unbilled extra parts or missed follow-ups after field visits",
      "No clear tracking of which enquiries converted into paid jobs",
    ],
    features: [
      {
        title: "AMC & Renewal Alerts",
        description: "Track active contracts, scheduled preventive visits, and 30-day renewal reminders automatically.",
      },
      {
        title: "Job Tickets & Technician Assignment",
        description: "Assign complaints or installations to technicians with mobile status updates and completion photos.",
      },
      {
        title: "Quotations & Spare Parts Billing",
        description: "Turn field inspection reports into clean quotations and invoices in one click.",
      },
      {
        title: "Customer Asset History",
        description: "See every past repair, replaced part, and warranty date linked to the client.",
      },
    ],
    howItWorksSummary: [
      "We map your enquiry → technician visit → AMC renewal cycle.",
      "We present a mobile-friendly sample for both office and field staff.",
      "We deploy and support your team during live service calls.",
    ],
    faqs: [
      {
        q: "Can technicians update job status from their Android phones?",
        a: "Yes, the system works cleanly in any mobile browser without heavy app setup.",
      },
      {
        q: "Is this suitable for CCTV, AC, RO, or machinery maintenance teams?",
        a: "Yes, it is built around preventive maintenance schedules, spare parts, and client ticket history.",
      },
    ],
    ctaHeading: "Never miss an AMC renewal or service ticket again.",
  },
  {
    slug: "traders-distributors",
    name: "Traders & Distributors",
    shortLabel: "Traders",
    icon: "truck",
    heroSubtitle:
      "Control multi-godown inventory, party-wise rate lists, credit limits, salesperson orders, and outstanding payment ageing.",
    seoTitle: "Trader & Distributor ERP Software in Pune & PCMC | Techbird Labs",
    seoDescription:
      "Custom software for wholesale traders and distributors in Pune & PCMC. Party-wise pricing, outstanding ageing, dispatch challans, and order booking.",
    keywords: [
      "distributor software Pune",
      "wholesale trading ERP PCMC",
      "outstanding payment tracking software Pune",
    ],
    painPoints: [
      "Different rates or credit days for different retailers causing billing errors",
      "Chasing overdue party payments without an accurate ageing breakdown",
      "Field salesmen sending orders on scattered WhatsApp texts that get missed",
      "Mismatch between godown physical stock and billed dispatch quantities",
    ],
    features: [
      {
        title: "Party-Wise Price Lists & Credit Limits",
        description: "Apply custom dealer tiers automatically and warn billing staff if credit limits are exceeded.",
      },
      {
        title: "Receivables & Ageing Reports",
        description: "View 15 / 30 / 60 / 90-day overdue bills per party and send polite WhatsApp payment reminders.",
      },
      {
        title: "Mobile Order Booking for Salesmen",
        description: "Field reps enter dealer orders directly on mobile so dispatch starts immediately.",
      },
      {
        title: "Godown Stock & Dispatch Challans",
        description: "Track inward lots, partial dispatches, and delivery challan status accurately.",
      },
    ],
    howItWorksSummary: [
      "We review your dealer tiers, credit rules, and godown flow.",
      "You review a sample order-to-dispatch dashboard before build.",
      "We migrate party & item masters and go live smoothly.",
    ],
    faqs: [
      {
        q: "Can we handle partial deliveries against one purchase order?",
        a: "Yes, pending quantities and multiple challans against a single order are tracked automatically.",
      },
      {
        q: "Can data be exported for Tally or our accountant?",
        a: "Yes, structured Excel/CSV sales, purchase, and ledger exports are included.",
      },
    ],
    ctaHeading: "Bring clarity to your godown stock and dealer receivables.",
  },
  {
    slug: "schools",
    name: "Schools",
    shortLabel: "Schools",
    icon: "graduation",
    heroSubtitle:
      "Simplify admissions, daily attendance, fee collection with instant receipts, and exam report cards—tailored to your school's exact format.",
    seoTitle: "School Management Software in Pune & PCMC | Techbird Labs",
    seoDescription:
      "Custom school management software in Pune & PCMC. Admissions, student attendance, fee receipts, due reminders, and exam report cards.",
    keywords: [
      "school management software Pune",
      "school ERP PCMC",
      "school fee management software Maharashtra",
    ],
    painPoints: [
      "Long queues at the fee counter and manual duplicate receipt books",
      "Hours spent compiling exam marks into report cards every term",
      "Chasing parents for pending fee installments without clear due lists",
      "Scattered admission registers across academic years",
    ],
    features: [
      {
        title: "Admissions & Student Records",
        description: "Centralized student profiles with GR numbers, documents, transport/house tags, and sibling links.",
      },
      {
        title: "Daily Attendance & Parent Alerts",
        description: "Teachers mark attendance in under 2 minutes with optional instant absence notification.",
      },
      {
        title: "Fees & Instant Receipts",
        description: "Class-wise fee structures, discounts, installment tracking, and branded PDF/print receipts.",
      },
      {
        title: "Exam Results & Report Cards",
        description: "Easy subject-wise marks entry and automated printable report cards in your school's layout.",
      },
    ],
    howItWorksSummary: [
      "We collect your current fee receipt & report card formats.",
      "We show a clickable sample to your principal and admin clerk.",
      "We import student data and train teachers before term start.",
    ],
    faqs: [
      {
        q: "Can the report card match our school's existing letterhead and grading pattern?",
        a: "Yes! Because we build around your requirements, your receipt and report card templates match your exact school format.",
      },
      {
        q: "Do teachers need technical training to enter attendance or marks?",
        a: "No, the teacher interface is clean and mobile-friendly, and we provide hands-on training for all staff.",
      },
    ],
    ctaHeading: "See a sample school portal customized to your receipt & report card layout.",
  },
  {
    slug: "tuition-classes",
    name: "Tuition Classes",
    shortLabel: "Tuition Classes",
    icon: "book",
    heroSubtitle:
      "Run batches effortlessly with quick attendance, automated fee reminders, test marks tracking, and clear parent communication.",
    seoTitle: "Tuition & Coaching Class Management Software in Pune | Techbird Labs",
    seoDescription:
      "Coaching and tuition class management software in Pune & PCMC. Batches, student attendance, fee reminders, and test marks tracking.",
    keywords: [
      "tuition class software Pune",
      "coaching institute management software PCMC",
      "student fee reminder software Pune",
    ],
    painPoints: [
      "Awkwardness or delays in reminding parents about pending fee installments",
      "Parents asking for test marks and attendance updates every few weeks",
      "Juggling multiple batches, timings, and classrooms on spreadsheets",
      "Losing track of new admission enquiries after demo lectures",
    ],
    features: [
      {
        title: "Batch & Timetable Management",
        description: "Organize Foundation, Board, JEE/NEET, or skill batches with faculty and room schedules.",
      },
      {
        title: "1-Minute Batch Attendance",
        description: "Mark present/absent quickly and send automatic WhatsApp updates to parents of absent students.",
      },
      {
        title: "Fee Installments & Reminders",
        description: "Track lump-sum or installment plans with polite scheduled fee due alerts and PDF receipts.",
      },
      {
        title: "Test Marks & Performance Ranks",
        description: "Publish weekly test scores, batch averages, and student progress summaries effortlessly.",
      },
    ],
    howItWorksSummary: [
      "We understand your batch structure and fee installment rules.",
      "We show you a working sample tailored for your coaching centre.",
      "We onboard your current students and train your coordinators.",
    ],
    faqs: [
      {
        q: "Does this work for small 50-student classes as well as multi-branch institutes?",
        a: "Yes, the software scales cleanly from a single coaching centre to multiple Pune/PCMC branches.",
      },
      {
        q: "Can we track demo-class enquiries before they convert into admissions?",
        a: "Yes, an admission enquiry follow-up list can be included right alongside active batches.",
      },
    ],
    ctaHeading: "Focus on teaching while your batches and fees stay organized.",
  },
  {
    slug: "construction",
    name: "Construction",
    shortLabel: "Construction",
    icon: "helmet",
    heroSubtitle:
      "Track site progress, material stock, labour attendance and payouts, client quotations, billing, and site expenses from anywhere.",
    seoTitle: "Construction & Contractor Management Software in Pune & PCMC | Techbird Labs",
    seoDescription:
      "Custom construction software in Pune & PCMC. Site tracking, material stock, labour attendance and payouts, BOQ quotations, and billing.",
    keywords: [
      "construction management software Pune",
      "contractor billing software PCMC",
      "labour attendance software construction Maharashtra",
    ],
    painPoints: [
      "No real-time visibility into how much cement, steel, or material is left at each site",
      "Messy paper muster books and disputes during weekly labour/thekedar payouts",
      "Site expenses eating into project profit before anyone notices",
      "Slow preparation of itemized BOQ quotations and RA bills",
    ],
    features: [
      {
        title: "Project & Site Tracking",
        description: "Monitor active sites, stage checklists, supervisor logs, and daily progress photos.",
      },
      {
        title: "Material & Stock Control",
        description: "Track vendor inward challans, site-to-site transfers, and daily consumption.",
      },
      {
        title: "Labour Attendance & Payments",
        description: "Log daily worker/mason attendance, advances, weekly kharchi, and contractor settlements.",
      },
      {
        title: "Quotations, Billing & Expenses",
        description: "Create BOQ quotations, track client RA bills, and monitor site-wise expenses vs budget.",
      },
    ],
    howItWorksSummary: [
      "We review your current BOQ format, muster sheet, and site expense categories.",
      "We build a mobile-friendly sample for both site supervisors and office accounts.",
      "We launch site-by-site with simple training for supervisors.",
    ],
    faqs: [
      {
        q: "Can site supervisors enter material inward and labour attendance on their phone?",
        a: "Yes, supervisors get a simplified mobile screen while owners see full cost & profit analytics.",
      },
      {
        q: "Can we track multiple active sites under one company dashboard?",
        a: "Yes, you can filter stock, labour cost, and billing by individual project or view combined totals.",
      },
    ],
    ctaHeading: "Get real-time control over every active construction site.",
  },
  {
    slug: "hotels-lodging-restaurants",
    name: "Hotels, Resorts & Lodging",
    shortLabel: "Hotels & Lodging",
    icon: "hotel",
    heroSubtitle:
      "All-in-one software and online booking website for hotels, resorts, and lodging & boarding businesses—covering room bookings, check-in/out, restaurant dining (KOT), and direct online reservations.",
    seoTitle: "Hotel, Lodging & Restaurant Management Software + Booking Website in Pune | Techbird Labs",
    seoDescription:
      "Custom hotel, resort, lodging & boarding, and restaurant software with an online booking website in Pune & PCMC. Room calendar, guest KYC, KOT dining bills, and direct bookings.",
    keywords: [
      "hotel management software Pune",
      "lodging and boarding software PCMC",
      "resort booking website developer Pune",
      "restaurant KOT and room billing software Maharashtra",
    ],
    painPoints: [
      "Double bookings or confusion between walk-in guests, phone reservations, and OTA portals",
      "Paying heavy commissions to third-party booking apps because you lack a direct online booking website",
      "Room service food orders and restaurant bills getting missed during guest checkout",
      "Manual guest ID registers, housekeeping tracking, and daily shift cash tally delays",
    ],
    features: [
      {
        title: "Direct Online Room & Table Booking Website",
        description:
          "Let guests check room photos, tariffs, live availability, and reserve rooms or tables directly on your website with instant WhatsApp confirmation.",
      },
      {
        title: "Front Desk, Check-In & Guest KYC",
        description:
          "Visual room status board (Available, Occupied, Dirty, Maintenance), quick check-in/out, ID upload, and GST invoice generation.",
      },
      {
        title: "Restaurant, Dining & KOT Billing",
        description:
          "Manage dine-in tables, kitchen order tickets (KOT), and post room-service meal bills directly onto the guest's room folio.",
      },
      {
        title: "Kitchen Stock, Staff & Daily Shift Tally",
        description:
          "Track kitchen raw ingredients, housekeeping tasks, and separate Cash/UPI/Card shift handover reports cleanly.",
      },
    ],
    howItWorksSummary: [
      "We map your room categories (AC/Non-AC/Suite), dining menu, and booking rules.",
      "We show you a clickable sample of both the front-desk software and online booking website.",
      "We load your rooms & menu, launch your website, and train your reception & kitchen staff.",
    ],
    faqs: [
      {
        q: "Can guests book rooms or dining tables directly from our website?",
        a: "Yes! We build your custom website with live room/tariff display and an online booking request or reservation flow synced with WhatsApp and your reception dashboard.",
      },
      {
        q: "If a staying guest orders food in the restaurant or room, can it be added to their room bill?",
        a: "Yes, dining and room-service KOT bills can be settled immediately or posted directly to the guest's final room checkout invoice.",
      },
    ],
    ctaHeading: "Launch your own hotel software and commission-free online booking website.",
  },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  return INDUSTRIES.find((ind) => ind.slug === slug);
}

/**
 * Core brand & business configuration for Techbird Labs.
 * Exact business details provided by the client.
 */

const isProduction = process.env.NODE_ENV === "production";
const resolvedSiteUrl = isProduction
  ? process.env.NEXT_PUBLIC_SITE_URL || "https://techbirdlabs.com"
  : process.env.NEXT_PUBLIC_LOCAL_URL || "http://localhost:3000";

export const SITE = {
  name: "Techbird Labs",
  tagline: "Your Business. Your Requirements. Our Technology.",
  phoneDisplay: "+91-9763626413",
  phoneRaw: "919763626413",
  phoneHref: "tel:+919763626413",
  whatsappHref:
    "https://wa.me/919763626413?text=Hello%20Techbird%20Labs%2C%20I%20would%20like%20to%20discuss%20a%20solution%20for%20my%20business.",
  email: "contact.techbirdlabs@gmail.com",
  emailHref: "mailto:contact.techbirdlabs@gmail.com",
  website: "techbirdlabs.com",
  url: resolvedSiteUrl,
  location: "Pune / PCMC, Maharashtra",
  workingHours: "Mon – Sat: 9:30 AM – 7:00 PM IST",
  responsePromise: "We reply within 2 business hours",
  gbpUrlPlaceholder:
    "https://www.google.com/maps/search/?api=1&query=Pimpri-Chinchwad%2C+Pune%2C+Maharashtra",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Software", href: "/software-solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Marketing", href: "/digital-marketing" },
  { label: "Design", href: "/graphic-design" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
] as const;

export const TECH_STACK_BADGES = [
  "Next.js & React",
  "TypeScript",
  "Node.js APIs",
  "MySQL & PostgreSQL",
  "REST APIs",
  "Tailwind CSS",
  "Cloud & Vercel",
  "WhatsApp APIs",
] as const;

export const BUSINESS_TYPES = [
  "Mechanical / Manufacturing",
  "School / Educational Institute",
  "Tuition / Coaching Class",
  "Construction / Real Estate",
  "Clinic / Dental Practice",
  "Hotel / Resort / Lodging & Restaurant",
  "Laundry / Dry Cleaning",
  "Retail Shop / Showroom",
  "Trader / Distributor",
  "Service Business",
  "Other Local Business",
] as const;

export const SERVICE_OPTIONS = [
  "Custom Software / ERP",
  "Business Website",
  "Digital Marketing (GBP / Meta / Google Ads)",
  "Graphic Design & Branding",
  "Employee / Attendance / Payroll System",
  "School / Tuition Management System",
  "Construction / Billing & Site Tracking",
  "Hotel, Lodging & Online Booking System",
  "Not Sure — Suggest the Right System",
] as const;

export const BUDGET_RANGES = [
  "Under ₹25,000",
  "₹25,000 – ₹60,000",
  "₹60,000 – ₹1,50,000",
  "₹1,50,000+",
  "Monthly Retainer (Marketing / Design)",
  "Not Sure Yet — Need Estimate",
] as const;

export const DEMO_SLOTS = [
  "10:00 AM – 11:00 AM",
  "11:30 AM – 12:30 PM",
  "2:30 PM – 3:30 PM",
  "4:00 PM – 5:00 PM",
  "5:30 PM – 6:30 PM",
] as const;

/**
 * Bilingual English / Marathi dictionary for Hero, CTAs, and Contact sections.
 */
export type Language = "en" | "mr";

export const TRANSLATIONS = {
  en: {
    badgeLocation: "Based in Pune / PCMC, Maharashtra",
    heroHeadline: "Software that runs your business, built around your needs.",
    heroSubhead:
      "Custom business software, practical websites, local digital marketing, and crisp brand design for small and mid-size businesses in Pune & PCMC.",
    ctaTalk: "Let's talk",
    ctaSeeWork: "See what we build",
    ctaWhatsapp: "Chat on WhatsApp",
    responsePromise: "Reply within 2 business hours • Free initial consultation",
    finalCtaTitle: "Ready to organize your business with software that actually fits?",
    finalCtaSubtitle:
      "Tell us how your team works today. We will show you a working sample before full development begins.",
    contactHeading: "Let's talk about your business requirements",
    contactSubheading:
      "Call us, message on WhatsApp, or fill out the enquiry form below. We respond within 2 business hours.",
    quoteTab: "Request a Quote",
    demoTab: "Book a Free Demo",
  },
  mr: {
    badgeLocation: "पुणे / पिंपरी-चिंचवड (PCMC), महाराष्ट्र स्थित",
    heroHeadline: "तुमच्या व्यवसायानुसार बनवलेले सॉफ्टवेअर, जे तुमचे काम सोपे करते.",
    heroSubhead:
      "पुणे आणि PCMC मधील लघु व मध्यम उद्योगांसाठी कस्टम बिझनेस सॉफ्टवेअर, बिझनेस वेबसाइट, डिजिटल मार्केटिंग आणि ब्रँड डिझाइन सेवा.",
    ctaTalk: "चला बोलूया",
    ctaSeeWork: "आमचे काम पहा",
    ctaWhatsapp: "WhatsApp वर संपर्क करा",
    responsePromise: "२ कामाच्या तासांत उत्तर • मोफत प्राथमिक सल्ला",
    finalCtaTitle: "तुमच्या व्यवसायासाठी योग्य सॉफ्टवेअर तयार करायचे आहे का?",
    finalCtaSubtitle:
      "तुमचे काम आज कसे चालते ते आम्हाला सांगा. पूर्ण डेव्हलपमेंटपूर्वी आम्ही तुम्हाला वर्किंग सॅम्पल दाखवतो.",
    contactHeading: "तुमच्या व्यवसायाच्या गरजांबद्दल बोला",
    contactSubheading:
      "कॉल करा, WhatsApp वर मेसेज करा किंवा खालील फॉर्म भरा. आम्ही २ कामाच्या तासांत संपर्क साधतो.",
    quoteTab: "कोटेशन मिळवा",
    demoTab: "मोफत डेमो बुक करा",
  },
} as const;

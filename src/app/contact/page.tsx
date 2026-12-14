import React from "react";
import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Contact & Get a Quote | Pune & PCMC Software & Marketing",
  description:
    "Contact Techbird Labs in Pune / PCMC. Call or WhatsApp +91-9763626413, book a free software demo, or request a custom quote.",
};

interface ContactPageProps {
  searchParams: Promise<{
    tab?: string;
    businessType?: string;
    services?: string;
    message?: string;
    wizard?: string;
  }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const defaultTab = params.tab === "demo" ? "demo" : "quote";
  const prefillServices = params.services
    ? params.services.split(",").map((s) => s.trim()).filter(Boolean)
    : [];

  return (
    <ContactView
      defaultTab={defaultTab}
      prefillBusinessType={params.businessType || ""}
      prefillServices={prefillServices}
      prefillMessage={params.message || ""}
      wizardSummary={params.wizard || ""}
    />
  );
}

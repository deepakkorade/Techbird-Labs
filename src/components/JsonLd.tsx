import { SITE } from "@/data/site";

/**
 * Emits LocalBusiness + ProfessionalService JSON-LD structured data for Pune / PCMC SEO.
 */
export function LocalBusinessJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: SITE.name,
    description:
      "Techbird Labs builds custom business software, ERP, business websites, digital marketing, and graphic design for small and mid-size businesses in Pune & PCMC, Maharashtra.",
    slogan: SITE.tagline,
    url: SITE.url,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Pimpri-Chinchwad" },
      { "@type": "State", name: "Maharashtra" },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pune / PCMC",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    openingHours: "Mo-Sa 09:30-19:00",
    priceRange: "₹₹",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT & Digital Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Business Software & ERP Development",
            areaServed: "Pune / PCMC, Maharashtra",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Digital Marketing & Google Business Profile Management",
            areaServed: "Pune / PCMC, Maharashtra",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Graphic Design & Corporate Branding",
            areaServed: "Pune / PCMC, Maharashtra",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Business Websites & Lead Generation Systems",
            areaServed: "Pune / PCMC, Maharashtra",
          },
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ServiceJsonLdProps {
  name: string;
  description: string;
  url: string;
}

export function ServiceJsonLd({ name, description, url }: ServiceJsonLdProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "LocalBusiness",
      name: SITE.name,
      telephone: SITE.phoneDisplay,
      email: SITE.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune / PCMC",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
    },
    areaServed: "Pune / PCMC, Maharashtra",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

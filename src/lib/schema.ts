import { BUSINESS, SITE_URL } from "@/config/business";
import type { ServiceItem } from "@/content/services";

export function buildElectricianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Electrician",
    name: BUSINESS.name,
    description: `${BUSINESS.experience.display} (${BUSINESS.experience.background}). Direct master electrical services in Salem – ${BUSINESS.address.postalCode}.`,
    url: SITE_URL,
    telephone: "+919003310526",
    email: BUSINESS.email,
    founder: {
      "@type": "Person",
      name: BUSINESS.owner,
      jobTitle: BUSINESS.role,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.corridor,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.state,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    },
    areaServed: BUSINESS.primaryAreas.map((a) => `${a.name}, Salem`),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "20:00",
      },
    ],
    priceRange: "₹₹",
  };
}

export function buildServiceSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    serviceType: service.title,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      "@type": "Electrician",
      name: BUSINESS.name,
      telephone: "+919003310526",
      address: {
        "@type": "PostalAddress",
        addressLocality: BUSINESS.address.city,
        addressRegion: BUSINESS.address.state,
        postalCode: BUSINESS.address.postalCode,
        addressCountry: BUSINESS.address.country,
      },
    },
    areaServed: {
      "@type": "City",
      name: "Salem",
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

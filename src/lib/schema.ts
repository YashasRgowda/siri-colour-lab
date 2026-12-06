import { fullAddress, site } from "@/data/site";
import { services, type Faq, type Service } from "@/data/services";

const abs = (path: string) => `${site.url}${path}`;
export const BUSINESS_ID = `${site.url}/#business`;

export function businessSchema() {
  const sameAs = [site.mapsPlaceUrl, ...Object.values(site.social).filter(Boolean)];
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": BUSINESS_ID,
    name: site.name,
    alternateName: [site.nameKannada, "Siri Color Lab", "SIRI COLOUR LAB"],
    description:
      "Photo studio and professional colour lab in Basavanagudi, Bangalore offering wedding, pre-wedding, baby and portrait photography, photo printing, album design and printing, large-format and canvas prints, photo restoration, frames and personalised gifts.",
    url: site.url,
    logo: abs("/icon.svg"),
    image: [abs("/images/lab-storefront.webp"), abs("/images/album-showcase.webp"), abs("/images/wedding-couple-traditional.webp")],
    telephone: site.primaryPhone.tel,
    email: site.email,
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: site.owner },
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Credit Card, Debit Card, Net Banking",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: `${site.address.area}, ${site.address.city}`,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsPlaceUrl,
    openingHoursSpecification: site.hours.schema.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: site.areasServed.map((name) => ({ "@type": "Place", name: `${name}, Bengaluru` })),
    contactPoint: site.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Kannada", "Hindi"],
    })),
    sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Photography, printing & album services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: abs(`/services/${s.slug}`) },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-IN",
    publisher: { "@id": BUSINESS_ID },
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    serviceType: s.title,
    description: s.seoDescription,
    url: abs(`/services/${s.slug}`),
    image: abs(s.image),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: "Bengaluru" },
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export { fullAddress };

export function articleSchema(p: import("@/data/blog").Post) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: abs(p.image),
    datePublished: p.date,
    dateModified: p.date,
    inLanguage: "en-IN",
    mainEntityOfPage: abs(`/blog/${p.slug}`),
    keywords: p.keywords.join(", "),
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: { "@id": BUSINESS_ID },
  };
}

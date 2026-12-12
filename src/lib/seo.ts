import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const DEFAULT_OG_IMAGE = "/images/hero-team.png";

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Set when the title already contains the brand name. */
  absoluteTitle?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const url = `${SITE_CONFIG.url}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.name,
      locale: "en_BD",
      url,
      title: absoluteTitle ? title : `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [{ url: image, alt: `${SITE_CONFIG.name} — ${title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${SITE_CONFIG.name}`,
      description,
      images: [image],
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_CONFIG.url}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      logo: `${SITE_CONFIG.url}/icons/logo-mark-icon.svg`,
      image: `${SITE_CONFIG.url}${DEFAULT_OG_IMAGE}`,
      description:
        "Startedge is a digital agency in Jatrabari, Dhaka, Bangladesh offering web development, e-commerce websites, UI/UX design, SEO, digital marketing, and website maintenance.",
      email: SITE_CONFIG.contact.email,
      telephone: "+8801644444889",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kalom Mansion, Jatrabari",
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      areaServed: [
        { "@type": "City", name: "Dhaka" },
        { "@type": "Country", name: "Bangladesh" },
      ],
      priceRange: "৳15,000–৳35,000",
      makesOffer: [
        "Web Development",
        "E-commerce Website Development",
        "SEO Services",
        "Digital Marketing",
        "UI/UX Design",
        "Website Maintenance",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      publisher: { "@id": `${SITE_CONFIG.url}/#organization` },
      inLanguage: "en-BD",
    },
  ],
};

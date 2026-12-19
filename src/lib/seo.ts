import type { Metadata } from "next";
import { SERVICE_LINKS, SITE } from "@/lib/site";

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Optional absolute or site-relative social image (1200x630). */
  image?: string;
};

/** Internal paths are authored by the application; use the same root URL everywhere. */
export function canonicalUrl(path: string): string {
  return `${SITE.url}${path === "" ? "/" : path}`;
}

export function createMetadata({
  title,
  description,
  path,
  image = "/og-image.jpg",
}: MetadataInput): Metadata {
  const canonical = canonicalUrl(path);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url: canonical,
      siteName: SITE.name,
      locale: SITE.locale,
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${SITE.name} — custom software development agency`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE.name}`,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/**
 * Only use a public link to the actual business listing, not a search query,
 * review form, Business Profile manager URL or an unrelated map location.
 * The owner must confirm that a shared link resolves to TwoStack.
 */
export function googleBusinessProfileUrl(value?: string): string | undefined {
  if (!value?.trim()) return undefined;

  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port) {
      return undefined;
    }

    const host = url.hostname;
    const path = url.pathname;
    const isShortLink =
      ((host === "maps.app.goo.gl" || host === "share.google") && /^\/[A-Za-z0-9_-]+\/?$/.test(path)) ||
      (host === "goo.gl" && /^\/maps\/[A-Za-z0-9_-]+\/?$/.test(path));
    const isGoogleMaps = host === "www.google.com" || host === "google.com" || host === "maps.google.com";
    const hasPlaceId = Boolean(url.searchParams.get("query_place_id")?.trim());
    const hasCid = /^\d+$/.test(url.searchParams.get("cid") ?? "");
    const isPlaceLink = isGoogleMaps && (
      /^\/maps\/place\/[^/]+/.test(path) ||
      ((path === "/maps" || path === "/maps/" || (host === "maps.google.com" && path === "/")) && hasCid) ||
      ((path === "/maps/search" || path === "/maps/search/") && hasPlaceId)
    );

    return isShortLink || isPlaceLink ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function createOrganizationGraph(profileUrl = process.env.GOOGLE_BUSINESS_PROFILE_URL) {
  const profile = googleBusinessProfileUrl(profileUrl);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        alternateName: SITE.alternateName,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE.url}/#logo`,
          url: `${SITE.url}/android-chrome-512x512.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE.url}/og-image.jpg`,
        description: SITE.description,
        telephone: SITE.phoneE164,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Colombo",
          addressRegion: SITE.region,
          addressCountry: "LK",
        },
        areaServed: [
          { "@type": "Country", name: SITE.country },
          { "@type": "Place", name: "Worldwide" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: SITE.phoneE164,
          email: SITE.email,
          areaServed: "Worldwide",
          availableLanguage: ["English", "Tamil", "Sinhala"],
        },
        sameAs: [...new Set([...Object.values(SITE.social), ...(profile ? [profile] : [])])],
        knowsAbout: [
          "Custom Web Application Development",
          "Web Application Development Services",
          "Ecommerce Development",
          "Mobile Application Development",
          "ERP Systems Development",
          "Custom Software Development",
          "Artificial Intelligence Automation",
          "WhatsApp AI Chatbot Development",
          "WhatsApp Business Automation",
          "Sinhala and Tamil AI Chatbots",
          "Voice Note and Image Recognition Chatbots",
          "Business Process Automation",
          "B2B Ecommerce Development",
          "Custom ERP Development",
          "AI Workflow Automation",
          "Software Engineering",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "TwoStack software development services",
          itemListElement: SERVICE_LINKS.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.label,
              url: `${SITE.url}${service.href}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        url: SITE.url,
        name: SITE.name,
        alternateName: SITE.alternateName,
        publisher: { "@id": `${SITE.url}/#organization` },
        inLanguage: SITE.language,
      },
    ],
  };
}

// Keep the existing layout integration and stable entity identifiers.
export const organizationGraph = createOrganizationGraph();

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE.url}${input.path}#service`,
    name: input.name,
    description: input.description,
    url: canonicalUrl(input.path),
    mainEntityOfPage: { "@id": `${canonicalUrl(input.path)}#webpage` },
    ...(input.serviceType ? { serviceType: input.serviceType } : {}),
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: [
      { "@type": "Country", name: SITE.country },
      { "@type": "Place", name: "Worldwide" },
    ],
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Startups, SMEs and enterprises",
    },
  };
}

export function faqSchema(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
) {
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

export function webPageSchema(input: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "ContactPage" | "AboutPage";
  mainEntityId?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": input.type ?? "WebPage",
    "@id": `${canonicalUrl(input.path)}#webpage`,
    url: canonicalUrl(input.path),
    name: input.name,
    description: input.description,
    isPartOf: { "@id": `${SITE.url}/#website` },
    about: { "@id": `${SITE.url}/#organization` },
    ...(input.mainEntityId ? { mainEntity: { "@id": input.mainEntityId } } : {}),
    inLanguage: SITE.language,
  };
}

export function breadcrumbSchema(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function jsonLd(schema: unknown) {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

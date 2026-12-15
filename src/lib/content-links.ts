import type { Article } from "./blog";
import { CASE_STUDIES } from "./portfolio-data";
import { SERVICE_LINKS } from "./site";

// Curated from documented project features, not inferred client outcomes.
const serviceStudies: Record<string, readonly string[]> = {
  "web-development": ["amazonshop-lk", "isports-cricket-store", "faux-fur-boa"],
  "ecommerce-development": ["faux-fur-boa", "isports-cricket-store", "amazonshop-lk"],
  "custom-software-development": ["faux-fur-boa", "amazonshop-lk"],
};

const relatedServices: Record<string, readonly string[]> = {
  "web-development": ["ecommerce-development", "custom-software-development", "ai-automation"],
  "ecommerce-development": ["erp-systems-development", "whatsapp-ai-chatbot", "web-development"],
  "mobile-development": ["custom-software-development", "web-development", "erp-systems-development"],
  "erp-systems-development": ["ecommerce-development", "custom-software-development", "ai-automation"],
  "ai-automation": ["whatsapp-ai-chatbot", "custom-software-development", "erp-systems-development"],
  "whatsapp-ai-chatbot": ["ai-automation", "ecommerce-development", "custom-software-development"],
  "custom-software-development": ["erp-systems-development", "ai-automation", "web-development"],
};

export function serviceStudySlugs(slug: string): readonly string[] {
  return Object.hasOwn(serviceStudies, slug) ? serviceStudies[slug] : [];
}

export function relatedServiceSlugs(slug: string): readonly string[] {
  return Object.hasOwn(relatedServices, slug) ? relatedServices[slug] : [];
}

export function servicesForStudy(slug: string) {
  if (!Object.hasOwn(CASE_STUDIES, slug)) return [];
  return SERVICE_LINKS.filter((service) =>
    serviceStudySlugs(service.href.split("/").pop()!).includes(slug),
  );
}

/** Exact editorial links first; don't present unrelated articles as evidence. */
export function serviceGuides(articles: readonly Article[], slug: string) {
  return articles.filter((article) => article.relatedService.href === `/services/${slug}`);
}

export function relatedArticles(articles: readonly Article[], current: Article, limit = 3) {
  const currentService = current.relatedService.href;
  const currentSlug = currentService.split("/").pop() ?? "";
  const nearby = relatedServiceSlugs(currentSlug).map((slug) => `/services/${slug}`);
  const rank = (item: Article) => {
    if (currentService !== "/services" && item.relatedService.href === currentService) return 3;
    if (item.category === current.category) return 2;
    if (nearby.includes(item.relatedService.href)) return 1;
    return 0;
  };
  const seen = new Set([current.slug]);
  return articles.filter((item) => {
    if (seen.has(item.slug)) return false;
    seen.add(item.slug);
    return rank(item) > 0;
  }).sort((a, b) => rank(b) - rank(a) || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, Math.max(0, limit));
}

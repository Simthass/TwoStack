import type { Article } from "@/lib/blog";
import { SERVICE_LINKS } from "@/lib/site";

export const ARTICLE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validArticleSlug(slug: string): boolean {
  return slug.length <= 90 && ARTICLE_SLUG.test(slug);
}

export function readingMinutes(body: Article["body"]): number {
  const text = (body ?? []).flatMap((block) =>
    block._type === "block" && Array.isArray(block.children)
      ? block.children.map((child) => typeof child.text === "string" ? child.text : "")
      : [],
  ).join(" ");
  return Math.max(1, Math.ceil(text.trim().split(/\s+/u).filter(Boolean).length / 200));
}

// A missing marketing link must not silently remove a published article.
export function normalizeArticle(item: Article): Article {
  const legacyLinks: Record<string, string> = {
    "/services/whatsapp-ai-automation": "/services/whatsapp-ai-chatbot",
    "/services/whatsapp-whatsapp ai business automation": "/services/whatsapp-ai-chatbot",
  };
  const href = item.relatedService?.href;
  const canonicalHref = href && Object.hasOwn(legacyLinks, href) ? legacyLinks[href] : href;
  const service = SERVICE_LINKS.find((entry) => entry.href === canonicalHref);
  return {
    ...item,
    description: item.description?.trim() || item.summary,
    author: item.author?.trim() || "TwoStack team",
    relatedService: service
      ? { label: item.relatedService?.label?.trim() || service.label, href: service.href }
      : { label: "Explore our services", href: "/services" },
    relatedCaseStudy: item.relatedCaseStudy?.label && /^\/portfolio\/[a-z0-9-]+$/.test(item.relatedCaseStudy.href)
      ? item.relatedCaseStudy : undefined,
    status: "published",
    sections: [],
    readingMinutes: readingMinutes(item.body),
  };
}

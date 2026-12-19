import type { Article } from "@/lib/blog";
import { SERVICE_LINKS } from "@/lib/site";
import { CASE_STUDY_ORDER } from "@/lib/portfolio-data";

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

/** Only public HTTPS URLs for editorial references and author profiles. */
export function publicEditorialUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && !url.username && !url.password ? url.href : undefined;
  } catch {
    return undefined;
  }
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
  const authorUrl = publicEditorialUrl(item.authorDetails?.url);
  const bio = typeof item.authorDetails?.bio === "string" ? item.authorDetails.bio.trim() : undefined;
  const sourceUrls = new Set<string>();
  const sources = (Array.isArray(item.sources) ? item.sources : []).flatMap((source) => {
    const url = publicEditorialUrl(source?.url);
    const title = typeof source?.title === "string" ? source.title.trim() : "";
    if (!url || !title || sourceUrls.has(url)) return [];
    sourceUrls.add(url);
    return [{ title, url }];
  });
  const updatedAt = typeof item.updatedAt === "string" &&
    Number.isFinite(Date.parse(item.updatedAt)) && Date.parse(item.updatedAt) >= Date.parse(item.publishedAt)
      ? item.updatedAt : undefined;
  return {
    ...item,
    updatedAt,
    authorDetails: bio || authorUrl ? { bio, url: authorUrl } : undefined,
    sources,
    description: item.description?.trim() || item.summary,
    author: item.author?.trim() || "TwoStack team",
    relatedService: service
      ? { label: item.relatedService?.label?.trim() || service.label, href: service.href }
      : { label: "Explore our services", href: "/services" },
    relatedCaseStudy: item.relatedCaseStudy?.label && CASE_STUDY_ORDER.some((slug) => item.relatedCaseStudy?.href === `/portfolio/${slug}`)
      ? item.relatedCaseStudy : undefined,
    status: "published",
    sections: [],
    readingMinutes: readingMinutes(item.body),
  };
}

/** Keep article headings beneath the page's H1, even if CMS content starts with H3. */
export function normalizeArticleHeadings(body: NonNullable<Article["body"]>): NonNullable<Article["body"]> {
  let hasSection = false;
  return body.map((block) => {
    if (block._type !== "block") return block;
    const style = block.style;
    if (style === "h1" || style === "h2") {
      hasSection = true;
      return style === "h1" ? { ...block, style: "h2" } : block;
    }
    if (style === "h3" && !hasSection) return { ...block, style: "h2" };
    return block;
  });
}

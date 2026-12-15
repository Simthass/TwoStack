import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { getPublishedArticles } from "@/lib/sanity";
import { CASE_STUDY_ORDER } from "@/lib/portfolio-data";
import { SERVICE_ORDER } from "@/lib/service-data";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const publishedArticles = await getPublishedArticles();
  const paths = [
    "/", "/services", "/portfolio", "/process", "/contact", "/about", "/blog",
    ...CASE_STUDY_ORDER.map((slug) => `/portfolio/${slug}`),
    ...SERVICE_ORDER.map((slug) => `/services/${slug}`),
  ];
  const entries = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const path of paths) {
    const url = canonicalUrl(path);
    entries.set(url, { url });
  }
  for (const article of publishedArticles) {
    const url = canonicalUrl(`/blog/${article.slug}`);
    if (entries.has(url)) continue;
    const lastModified = article.updatedAt ?? article.publishedAt;
    entries.set(url, { url, ...(Number.isFinite(Date.parse(lastModified)) ? { lastModified } : {}) });
  }
  return [...entries.values()];
}

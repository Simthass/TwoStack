import { cache } from "react";
import { normalizeArticle, validArticleSlug } from "@/lib/article-data";
import { createClient } from "next-sanity";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { publishedArticles, type Article } from "@/lib/blog";

const projectId = process.env.NEXT_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_SANITY_DATASET;
export const sanityConfigured = Boolean(projectId && dataset);
const client = sanityConfigured
  ? createClient({
      projectId: projectId!,
      dataset: dataset!,
      apiVersion: "2026-09-01",
      useCdn: true,
      perspective: "published",
    })
  : null;
const builder = client ? createImageUrlBuilder(client) : null;

export function sanityImageUrl(source: SanityImageSource) {
  if (!builder) throw new Error("Sanity is not configured");
  return builder.image(source).url();
}

const query = `*[_type == "post" && defined(slug.current) && defined(title) && defined(publishedAt) && dateTime(publishedAt) <= dateTime(now())] | order(publishedAt desc, _id asc) {
  "slug": slug.current, title, seoTitle, "description": coalesce(seoDescription, summary), summary, category,
  "author": authorName, authorDetails, sources, publishedAt, "updatedAt": contentUpdatedAt, relatedService, relatedCaseStudy, coverImage, body
}`;

export const getPublishedArticles = cache(async (): Promise<Article[]> => {
  if (Boolean(projectId) !== Boolean(dataset)) {
    throw new Error("Set both NEXT_SANITY_PROJECT_ID and NEXT_SANITY_DATASET.");
  }
  if (!client) return [...publishedArticles];

  // Let ISR retain its last successful render during a CMS outage. Substituting
  // seed content here would cache a smaller sitemap and 404 real CMS articles.
  const entries = await client.fetch<Article[]>(
    query,
    {},
    { next: { revalidate: 60 } },
  );
  const seen = new Set<string>();
  return entries
    .filter((item) =>
      typeof item.slug === "string" && validArticleSlug(item.slug) &&
      item.title && item.body?.length && Number.isFinite(Date.parse(item.publishedAt)),
    )
    .filter((item) => {
      if (seen.has(item.slug)) return false;
      seen.add(item.slug);
      return true;
    })
    .map(normalizeArticle);
});

export async function getPublishedArticle(slug: string) {
  if (!validArticleSlug(slug)) return undefined;
  return (await getPublishedArticles()).find((article) => article.slug === slug);
}

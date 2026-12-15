import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Keep the default rule open to legitimate search crawlers, including AI search.
  // Studio is crawlable so engines can observe its existing noindex header.
  const protectedPaths = ["/api/", "/admin/", "/agency/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: protectedPaths,
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}

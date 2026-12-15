import assert from "node:assert/strict";
import test from "node:test";
import { SERVICE_LINKS, SITE } from "../src/lib/site";
import { SERVICE_ORDER, SERVICES } from "../src/lib/service-data";
import { CASE_STUDY_ORDER } from "../src/lib/portfolio-data";
import { publishedArticles, type Article } from "../src/lib/blog";
import { canonicalUrl, createMetadata, serviceSchema, webPageSchema } from "../src/lib/seo";
import { normalizeArticle, publicEditorialUrl } from "../src/lib/article-data";
import { relatedArticles, relatedServiceSlugs, serviceGuides, serviceStudySlugs, servicesForStudy } from "../src/lib/content-links";
import { SERVICE_SCOPING } from "../src/lib/service-scoping";
import robots from "../src/app/robots";
import nextConfig from "../next.config";

const sample = publishedArticles[0];

test("every maintained service has distinct cost guidance and relevant service links", () => {
  assert.deepEqual(Object.keys(SERVICE_SCOPING).sort(), [...SERVICE_ORDER].sort());
  assert.equal(new Set(Object.values(SERVICE_SCOPING).map((value) => value.question)).size, SERVICE_ORDER.length);
  for (const slug of SERVICE_ORDER) {
    assert.ok(SERVICE_SCOPING[slug].answer.length > 80);
    const related = SERVICES[slug].related ?? relatedServiceSlugs(slug);
    assert.equal(new Set(related).size, related.length);
    assert.ok(related.length > 0 && related.every((target) => target !== slug && SERVICE_ORDER.some((slug) => slug === target)));
    assert.ok(serviceStudySlugs(slug).every((target) => CASE_STUDY_ORDER.some((slug) => slug === target)));
  }
  assert.deepEqual(serviceStudySlugs("__proto__"), []);
});

test("case study links are reciprocal and point to advertised services", () => {
  for (const study of CASE_STUDY_ORDER) {
    const services = servicesForStudy(study);
    assert.ok(services.length > 0);
    for (const service of services) {
      assert.ok(SERVICE_LINKS.includes(service));
      assert.ok(serviceStudySlugs(service.href.split("/").pop()!).includes(study));
    }
  }
  assert.deepEqual(servicesForStudy("missing"), []);
});

test("related guides prioritize exact service, avoid duplicates and exclude unrelated content", () => {
  const article = (slug: string, service: string, category: string): Article => ({
    ...sample, slug, category, relatedService: { label: "Service", href: `/services/${service}` },
  });
  const current = article("current", "ai-automation", "Automation");
  const same = article("same", "ai-automation", "Case notes");
  const category = article("category", "mobile-development", "Automation");
  const nearby = article("nearby", "whatsapp-ai-chatbot", "WhatsApp AI");
  const unrelated = article("unrelated", "web-development", "Web development");
  const all = [current, unrelated, category, nearby, same, same];
  assert.deepEqual(relatedArticles(all, current).map((a) => a.slug), ["same", "category", "nearby"]);
  assert.deepEqual(serviceGuides([current, same, category], "ai-automation").map((a) => a.slug), ["current", "same"]);
});

test("editorial URLs, dates and references are normalized without inventing author details", () => {
  const valid = "https://example.com/reference";
  for (const input of ["javascript:alert(1)", "http://example.com", "//example.com", "https://a:b@example.com", null]) assert.equal(publicEditorialUrl(input), undefined);
  const article = normalizeArticle({ ...sample, authorDetails: { bio: " Real bio ", url: valid }, sources: [{ title: " Source ", url: valid }, { title: "Duplicate", url: valid }, { title: "Bad", url: "javascript:alert(1)" }], updatedAt: "2000-01-01", relatedCaseStudy: { label: "Missing", href: "/portfolio/missing" } });
  assert.deepEqual(article.authorDetails, { bio: "Real bio", url: valid });
  assert.deepEqual(article.sources, [{ title: "Source", url: valid }]);
  assert.equal(article.updatedAt, undefined);
  assert.equal(article.relatedCaseStudy, undefined);
  assert.equal(normalizeArticle(sample).authorDetails, undefined);
  assert.equal(normalizeArticle({ ...sample, updatedAt: sample.publishedAt }).updatedAt, sample.publishedAt);
});

test("service and webpage structured data share canonical entity identifiers", () => {
  assert.equal(canonicalUrl(""), `${SITE.url}/`);
  assert.equal(canonicalUrl("/"), `${SITE.url}/`);
  for (const service of Object.values(SERVICES)) {
    const input = { name: service.metadataTitle, description: service.description, path: `/services/${service.slug}` };
    const entity = serviceSchema(input);
    const page = webPageSchema({ ...input, mainEntityId: entity["@id"] });
    assert.deepEqual(entity.mainEntityOfPage, { "@id": page["@id"] });
    assert.deepEqual(page.mainEntity, { "@id": entity["@id"] });
    assert.equal(page.url, createMetadata({ ...input, title: input.name }).alternates?.canonical);
  }
});

test("public search crawling remains allowed; private endpoints get noindex headers", async () => {
  const rule = robots();
  assert.equal(rule.sitemap, `${SITE.url}/sitemap.xml`);
  assert.deepEqual(rule.rules, [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin/", "/agency/"] }]);
  const headers = await nextConfig.headers!();
  for (const source of ["/studio/:path*", "/api/:path*"]) {
    assert.ok(headers.find((entry) => entry.source === source)?.headers.some((header) => header.key === "X-Robots-Tag" && header.value.includes("noindex")));
  }
});

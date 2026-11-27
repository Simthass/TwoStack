import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { SERVICE_LINKS, SITE } from "../src/lib/site";
import { SERVICE_ORDER } from "../src/lib/service-data";
import { CASE_STUDY_ORDER } from "../src/lib/portfolio-data";
import { publishedArticles, type Article } from "../src/lib/blog";
import { normalizeArticle, readingMinutes, validArticleSlug } from "../src/lib/article-data";
import { createMetadata, jsonLd } from "../src/lib/seo";
import sitemap from "../src/app/sitemap";

const sample = {
  ...publishedArticles[0],
  body: [{ _type: "block", _key: "body", children: [{ _type: "span", _key: "text", text: "word ".repeat(401), marks: [] }], markDefs: [], style: "normal" }],
} satisfies Article;

test("every advertised service has an actual page and one canonical path", () => {
  assert.deepEqual([...SERVICE_ORDER].sort(), SERVICE_LINKS.map((s) => s.href.split("/").pop()).sort());
  for (const s of SERVICE_LINKS) assert.ok(existsSync(`src/app${s.href}/page.tsx`), s.href);
});
test("sitemap includes every service, case study and published seed without removed URLs", async () => {
  // Run this suite with both Sanity variables unset; production CMS is never mutated.
  assert.ok(!process.env.NEXT_SANITY_PROJECT_ID && !process.env.NEXT_SANITY_DATASET);
  const urls = (await sitemap()).map((entry) => entry.url);
  assert.equal(new Set(urls).size, urls.length);
  for (const path of [...SERVICE_LINKS.map((s) => s.href), ...CASE_STUDY_ORDER.map((s) => `/portfolio/${s}`), ...publishedArticles.map((a) => `/blog/${a.slug}`)]) {
    assert.ok(urls.includes(`${SITE.url}${path}`), path);
  }
  assert.ok(urls.every((url) => !/pos-system-development|whatsapp-ai-automation|\/studio|www\./.test(url)));
});
test("canonical and social metadata use the production hostname", () => {
  const metadata = createMetadata({ title: "Example", description: "Description", path: "/services/ai-automation" });
  assert.equal(metadata.alternates?.canonical, "https://twostack.lk/services/ai-automation");
  assert.equal(metadata.openGraph?.url, metadata.alternates?.canonical);
});
test("JSON-LD cannot terminate its script element", () => {
  const data = { text: '</script><script>alert("x")</script>' };
  assert.ok(!jsonLd(data).includes("<"));
  assert.deepEqual(JSON.parse(jsonLd(data)), data);
});
test("valid published article slugs are reachable; traversal and malformed slugs are rejected", () => {
  assert.equal(validArticleSlug("whatsapp-ai-automation-sri-lanka"), true);
  for (const slug of ["../admin", "a/b", "a--b", "-a", "a-", "", "a".repeat(91)]) assert.equal(validArticleSlug(slug), false, slug);
});
test("reading time counts readable words, not CMS JSON or image metadata", () => {
  assert.equal(readingMinutes(sample.body), 3);
  assert.equal(readingMinutes([{ _type: "image", _key: "image", asset: { _ref: "x".repeat(10000) } } as never]), 1);
});
test("an incomplete related-service field does not discard a published article", () => {
  const article = normalizeArticle({ ...sample, relatedService: undefined } as unknown as Article);
  assert.equal(article.slug, sample.slug);
  assert.deepEqual(article.relatedService, { label: "Explore our services", href: "/services" });
});
test("historical malformed CMS service links resolve to the maintained chatbot page", () => {
  const article = normalizeArticle({ ...sample, relatedService: { label: "Chatbot", href: "/services/whatsapp-whatsapp ai business automation" } });
  assert.equal(article.relatedService.href, "/services/whatsapp-ai-chatbot");
});
test("unknown external or prototype-like related links never become navigation targets", () => {
  for (const href of ["https://other.example/", "__proto__", "/services/pos-system-development"]) {
    assert.equal(normalizeArticle({ ...sample, relatedService: { label: "Link", href } }).relatedService.href, "/services");
  }
});
test("the legacy WhatsApp route consolidates to the maintained page", () => {
  assert.match(readFileSync("src/app/services/whatsapp-ai-automation/page.tsx", "utf8"), /permanentRedirect\("\/services\/whatsapp-ai-chatbot"\)/);
});

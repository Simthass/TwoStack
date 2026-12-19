import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { SITE } from "../src/lib/site";
import { SERVICES, SERVICE_ORDER } from "../src/lib/service-data";
import { FAQS } from "../src/lib/faq-data";
import { SERVICE_SCOPING } from "../src/lib/service-scoping";
import { createMetadata, createOrganizationGraph, serviceSchema } from "../src/lib/seo";
import sitemap from "../src/app/sitemap";
import nextConfig from "../next.config";

test("global language and descriptors retain the real Sri Lankan organization identity", () => {
  assert.equal(SITE.language, "en");
  assert.equal(SITE.country, "Sri Lanka");
  assert.equal(SITE.url, "https://twostack.lk");
  const graph = createOrganizationGraph()["@graph"];
  const organization = graph[0];
  assert.equal(organization.address?.addressCountry, "LK");
  assert.equal(organization.contactPoint?.areaServed, "Worldwide");
  assert.equal(graph[1].inLanguage, "en");
  assert.match(SITE.description, /worldwide/i);
});

test("service pages have distinct global-first search metadata and preserved canonicals", () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const slug of SERVICE_ORDER) {
    const service = SERVICES[slug];
    const title = service.seoTitle ?? service.metadataTitle;
    const path = `/services/${slug}`;
    assert.doesNotMatch(title, /Sri Lanka|Colombo/i);
    assert.doesNotMatch(service.title, /Sri Lanka|Colombo/i);
    assert.ok(title.length + " | TwoStack".length <= 65, title);
    assert.ok(service.description.length <= 160, service.description);
    titles.add(title);
    descriptions.add(service.description);
    assert.equal(createMetadata({ title, description: service.description, path }).alternates?.canonical, SITE.url + path);
    assert.ok(serviceSchema({ name: title, description: service.description, path }).areaServed.some((place) => place.name === "Sri Lanka"));
    assert.doesNotMatch(SERVICE_SCOPING[slug].question, /Sri Lanka/i);
  }
  assert.equal(titles.size, SERVICE_ORDER.length);
  assert.equal(descriptions.size, SERVICE_ORDER.length);
});

test("local and international SEO share the main website with no separate country landing page", async () => {
  const urls = (await sitemap()).map((entry) => entry.url);
  assert.ok(!urls.includes(SITE.url + "/sri-lanka"));
  assert.ok(urls.includes(SITE.url + "/about"));
  assert.ok(!existsSync("src/app/sri-lanka/page.tsx"));
  assert.doesNotMatch(readFileSync("src/components/Footer.tsx", "utf8"), /href="\/sri-lanka"/);
  assert.doesNotMatch(readFileSync("src/app/about/page.tsx", "utf8"), /href="\/sri-lanka"/);
  assert.match(readFileSync("src/components/Footer.tsx", "utf8"), /Based in Sri Lanka · Working worldwide/);
  assert.ok(FAQS.some((faq) => /international clients/i.test(faq.question) && /Colombo, Sri Lanka/.test(faq.answer)));
  const redirects = await nextConfig.redirects?.();
  assert.ok(redirects?.some((rule) => rule.source === "/sri-lanka" && rule.destination === "/about" && rule.permanent === true));
});

test("approved homepage benefit layout uses monochrome content and a single anchor", () => {
  const source = readFileSync("src/components/WhatYouGetSection.tsx", "utf8");
  for (const title of ["Faster operations", "Connected systems", "Better user experiences", "Clear performance insights", "Room to grow", "Reliable foundations", "One connected system"]) {
    assert.ok(source.includes(title), title);
  }
  assert.match(source, /id="what-you-get"/);
  assert.doesNotMatch(readFileSync("src/app/page.tsx", "utf8"), /id="what-you-get"/);
  assert.doesNotMatch(source, /radial-gradient|rounded-|tintBg|setTimeout|#[0-9a-f]{3,8}/i);
  assert.match(source, /href="\/services"/);
});

test("primary homepage project enquiry has a direct accessible contact route", () => {
  const source = readFileSync("src/components/Hero.tsx", "utf8");
  assert.match(source, /href="\/contact"/);
  assert.match(source, /DISCUSS YOUR PROJECT/);
});

test("CMS article heading normalization preserves text and prevents a leading H3", async () => {
  const { normalizeArticleHeadings } = await import("../src/lib/article-data");
  const body = ["h3", "h3", "h2", "h3", "normal"].map((style, index) => ({
    _type: "block" as const,
    _key: String(index),
    style,
    children: [{ _type: "span" as const, _key: "text", text: "Content", marks: [] }],
    markDefs: [],
  }));
  assert.deepEqual(normalizeArticleHeadings(body).map((item) => item.style), ["h2", "h2", "h2", "h3", "normal"]);
  assert.equal(body[0].style, "h3");
});

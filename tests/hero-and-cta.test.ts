import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { HOME_HEADING, HOME_TITLE, SITE } from "../src/lib/site";
import { SERVICES } from "../src/lib/service-data";

const read = (path: string) => readFileSync(path, "utf8");

test("homepage has a descriptive commercial heading and title", () => {
  assert.match(HOME_TITLE, /custom software development company/i);
  assert.match(HOME_HEADING, /custom software development.*worldwide/i);
  assert.ok(SITE.description.length <= 160);
  assert.match(read("src/app/page.tsx"), /absolute:.*HOME_TITLE.*SITE.name/);
  assert.match(read("src/components/Hero.tsx"), /\{HOME_HEADING\}/);
});

test("each service hero has its own descriptive search topic", () => {
  const keywords = {
    "web-development": /custom web application development/i,
    "ecommerce-development": /custom ecommerce development/i,
    "mobile-development": /mobile app development/i,
    "erp-systems-development": /custom ERP software development/i,
    "ai-automation": /AI workflow automation services/i,
    "whatsapp-ai-chatbot": /WhatsApp AI chatbot development/i,
    "custom-software-development": /custom business software development/i,
  };
  for (const [slug, term] of Object.entries(keywords)) {
    assert.match(SERVICES[slug].title, term, slug);
    assert.ok(SERVICES[slug].intro.length > 50);
  }
});

test("the redundant curved CTA no longer exists or has consumers", () => {
  assert.ok(!existsSync("src/components/services/CtaFooter.tsx"));
  for (const file of readdirSync("src", { recursive: true })) {
    if (typeof file === "string" && file.endsWith(".tsx")) {
      assert.doesNotMatch(read("src/" + file), /<CtaFooter|import CtaFooter/);
    }
  }
  assert.match(read("src/components/Footer.tsx"), /Get in Touch <ActionArrow/);
});

test("all primary CTAs use the shared monochrome interaction", () => {
  for (const file of [
    "src/components/Footer.tsx",
    "src/components/Hero.tsx",
    "src/components/Nav.tsx",
    "src/components/services/Hero.tsx",
    "src/components/seo/ServiceLandingPage.tsx",
    "src/components/portfolio/PortfolioCaseStudy.tsx",
    "src/components/contact/ContactForm.tsx",
    "src/app/about/page.tsx",
    "src/app/process/page.tsx",
    "src/app/blog/page.tsx",
    "src/app/blog/[slug]/page.tsx",
    "src/app/not-found.tsx",
  ]) {
    const content = read(file);
    assert.match(content, /className="ts-action\b/, file);
    assert.match(content, /<ActionArrow\s*\/>/, file);
    assert.doesNotMatch(content, /#25D366|#20bd5a/, file);
  }
  const css = read("src/app/globals.css");
  assert.match(css, /\.ts-action:not\(:disabled\):hover/);
  assert.match(css, /rotate\(-45deg\)/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});

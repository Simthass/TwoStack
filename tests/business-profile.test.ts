
import assert from "node:assert/strict";
import test from "node:test";
import { createOrganizationGraph, googleBusinessProfileUrl, jsonLd } from "../src/lib/seo";
import { SERVICE_LINKS, SITE } from "../src/lib/site";

// Synthetic URLs for format tests only; none is a real TwoStack listing.
const exampleProfile = "https://maps.app.goo.gl/ExampleTestLink";

test("a configured public profile joins the existing organization identity links", () => {
  const [organization, website] = createOrganizationGraph(exampleProfile)["@graph"];
  assert.equal(organization["@type"], "Organization");
  assert.equal(organization["@id"], `${SITE.url}/#organization`);
  assert.equal(organization.name, "TwoStack");
  assert.equal(organization.alternateName, "TwoStack.lk");
  assert.equal(organization.telephone, SITE.phoneE164);
  assert.deepEqual(organization.sameAs, [...Object.values(SITE.social), exampleProfile]);
  assert.equal(organization.logo?.url, `${SITE.url}/android-chrome-512x512.png`);
  assert.equal(organization.hasOfferCatalog?.itemListElement.length, SERVICE_LINKS.length);
  assert.deepEqual(website.publisher, { "@id": organization["@id"] });
  assert.equal(website.alternateName, organization.alternateName);
  assert.equal(website["@id"], `${SITE.url}/#website`);
  assert.deepEqual(JSON.parse(jsonLd(createOrganizationGraph(exampleProfile))), createOrganizationGraph(exampleProfile));
});

test("missing or invalid listing URLs leave only the existing social links", () => {
  for (const value of ["", " ", "not a URL", "https://example.com/maps/place/TwoStack", "http://maps.app.goo.gl/ExampleTestLink", "https://business.google.com/", "https://g.page/r/Example/review", "https://www.google.com/maps/search/TwoStack", "https://maps.app.goo.gl.example.com/Example", "https://user@maps.app.goo.gl/Example", "https://maps.app.goo.gl/", "https://www.google.com/maps?cid=abc"]) {
    assert.equal(googleBusinessProfileUrl(value), undefined, value);
    assert.deepEqual(createOrganizationGraph(value)["@graph"][0].sameAs, Object.values(SITE.social), value);
  }
});

test("public place links and Google Maps sharing formats are supported", () => {
  for (const value of [exampleProfile, "https://share.google/ExampleTestLink", "https://goo.gl/maps/ExampleTestLink", "https://www.google.com/maps/place/Example/", "https://www.google.com/maps?cid=123", "https://www.google.com/maps/search/?api=1&query=Example&query_place_id=ExampleId"]) {
    assert.equal(googleBusinessProfileUrl(` ${value} `), value);
  }
});

test("the deployment environment variable supplies the listing URL by default", () => {
  const original = process.env.GOOGLE_BUSINESS_PROFILE_URL;
  try {
    process.env.GOOGLE_BUSINESS_PROFILE_URL = exampleProfile;
    assert.ok(createOrganizationGraph()["@graph"][0].sameAs?.includes(exampleProfile));
    delete process.env.GOOGLE_BUSINESS_PROFILE_URL;
    assert.deepEqual(createOrganizationGraph()["@graph"][0].sameAs, Object.values(SITE.social));
  } finally {
    if (original === undefined) delete process.env.GOOGLE_BUSINESS_PROFILE_URL;
    else process.env.GOOGLE_BUSINESS_PROFILE_URL = original;
  }
});

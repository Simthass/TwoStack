# TwoStack SEO repairs and deployment handover

Prepared 27 November 2026. Based on the uploaded `TwoStack.zip`, the earlier OpenSEO/Search Console inspection, and local source, build, HTTP and browser checks. These are replacement source files; they have **not been deployed to twostack.lk**. The original upload is unchanged.

## What the evidence says

There is no evidence from the inspected URLs of a site-wide indexing block. Several existing pages are indexed. The actionable problems are a missing advertised service route in the upload, inconsistent URLs, fragile CMS error handling, and weak discovery and conversion paths. Being indexed does not mean a page will rank competitively.

The previous Search Console sample covered 23 August–23 November 2026. Treat these as a historical baseline, not results of this code change:

| Query | Clicks | Impressions | Average position |
|---|---:|---:|---:|
| twostack | 15 | 61 | 3.5 |
| AI automation Sri Lanka | — | 8 | 19.4 |
| mobile development query inspected | — | 31 | 64.5 |
| web development query inspected | — | 32 | 88.3 |
| ecommerce query inspected | — | 15 | 95.7 |

The homepage and five established service pages were indexed in that inspection. ERP, WhatsApp chatbot, the services index and two CMS articles were reported as unknown to Google; blog/process URLs were discovered but not indexed. These statuses can change after recrawling. Full Page indexing, Manual Actions, Security Issues and Core Web Vitals reports were not verified.

## Repairs included

| Finding in uploaded source | Change | Practical effect |
|---|---|---|
| `/services/ai-automation` appeared in service data, navigation and sitemap but had no page implementation | Added the route using the existing AI service content and shared landing-page component | Removes a broken advertised destination |
| A second WhatsApp service page duplicated the offer and used the wrong `.com` social URL | Permanent redirect from `/services/whatsapp-ai-automation` to `/services/whatsapp-ai-chatbot` | Consolidates the two destinations |
| CMS errors could silently substitute seed articles | Configured Sanity errors propagate to Next.js ISR; partial configuration fails explicitly | Avoids replacing real article listings/sitemap URLs with a smaller seed set during an outage |
| Published articles could be lost because a marketing link was missing or malformed | Normalize optional related-service links to maintained routes; validate article slugs | Keeps otherwise valid articles available and removes bad service targets |
| Important text started at opacity zero in animation components | Visible initial server-rendered content across shared sections | Content remains usable before hydration and with JavaScript disabled |
| Homepage service copy lacked direct service destinations | Added descriptive service links | Helps visitors and crawlers reach the service pages |
| FAQ interaction depended on JavaScript | Native `details`/`summary` FAQ | Answers work without JavaScript and remain consistent with the FAQ data |
| Case-study/article structured data needed cleanup | Added breadcrumb data, consistent entity identifiers and safe JSON serialization; case studies use `WebPage` | Clearer machine-readable relationships without invented ratings or claims |
| Studio instructions disagreed with its route | Standardized `/studio`, added explicit metadata and HTTP `noindex` | Separates editorial tooling from public search results |
| Some image/font and navigation behavior was fragile | Responsive image sizes, intrinsic CMS image dimensions, corrected font variables, native link behavior, visible focus and reduced-motion CSS | More stable rendering and usable navigation |
| Services did not lead directly to relevant proof and a scoped enquiry | Linked existing relevant case studies; added scope/cost explanation and service-preselected contact links | Makes the next step clearer for prospective clients |
| Form delivery could wait indefinitely; analytics exceptions could interrupt interactions | Ten-second provider timeout, best-effort analytics and no-JavaScript contact alternatives | More resilient enquiry flow |
| Demo metrics could be read as actual performance claims | Explicit demo labels | Distinguishes illustrations from evidence |
| Dependency audit included a critical finding | Next.js and matching tooling updated to 16.4.6; compatible transitive updates included | Removes the critical finding in the checked dependency tree |

No production CMS documents were edited. No emails or outreach messages were sent. No prices, testimonials, clients, traffic gains or measured project results were invented.

## Your removed POS URLs

Both host variants of `/services/pos-system-development` remain removed. The apex route returns 404; the existing www-to-apex redirect leads to that removed route. They are absent from the sitemap and maintained internal service links. They were not recreated or redirected to an unrelated service.

This is expected behavior for a deliberately deleted page. Google's Removals tool temporarily hides results; keeping the content removed with an appropriate HTTP response handles the permanent removal. A historical 404 can remain in Search Console while Google recrawls. Do not treat that alone as an error blocking the rest of the site. Check that your removal request targeted the POS URL, not a broad `/services/` prefix.

## Validation and limits

- ESLint, TypeScript route generation/type checking and production build passed.
- Automated tests: 20 passed, zero failures. They cover service/sitemap consistency, canonical metadata, JSON-LD escaping, article normalization and contact validation/provider failures.
- HTTP checks passed for all 22 sitemap pages in the **unconfigured-CMS/seed-content build**: status codes, unique titles, descriptions, one H1, canonicals, social URLs, parseable JSON-LD and internal page links. Redirects, intentional/unknown 404s, Studio noindex and robots were also checked.
- Browser checks passed on five representative pages at mobile width, with JavaScript both enabled and disabled. Checked visible headings, no horizontal overflow, native FAQ interaction, service links, contact preselection and a mocked successful form submission. Desktop and mobile renderings were visually reviewed.
- These checks do not certify every possible browser, CMS document or accessibility criterion. Production Sanity content, authenticated Studio editing, actual email delivery, hosting rules and field performance still require the deployment checks below. Parseable JSON-LD is not a promise of rich-result eligibility.

**Remaining dependency findings:** the final npm audit reported 17 affected package entries: 4 high, 13 moderate, zero critical. This count includes packages affected through dependencies, not 17 independently confirmed exploitable site bugs. The high entries were `adm-zip`, nested `js-yaml`, `@sanity/cli` and `@sanity/runtime-cli`. Other findings trace through packages including `minimatch`, `uuid`, Sanity and next-sanity. The automatic proposed resolution includes a Sanity major-version change. That migration was not forced into this SEO repair. Review and test a coordinated Sanity upgrade before treating the dependency audit as clean. The supplied security audit JSON records the exact versions, paths and advisory links checked.

## Apply and deploy

1. Commit or back up your current working tree. Apply these files against the uploaded version, reviewing conflicts if your local project has changed since the upload. The file index maps every complete replacement file to its original project path.
2. Either copy the complete replacement files to those paths, or use the supplied patch from the project root:

   ```bash
   git apply --check /path/to/TwoStack-seo-fixes.patch
   git apply /path/to/TwoStack-seo-fixes.patch
   npm ci
   npm run lint
   npm test
   npm run typecheck
   npm run build
   ```

   Tests use the seed-content configuration; run them with both `NEXT_SANITY_PROJECT_ID` and `NEXT_SANITY_DATASET` unset in the test shell. Do not remove the real production variables. `npm ci` uses the supplied lockfile.
3. Deploy to a preview with the same real Sanity project/dataset and contact configuration as production. **Preserve your existing CMS documents. Do not run the seed import against the production dataset as part of this update.** Check your real articles, their images and their sitemap entries, including the two articles seen in GSC. Articles require lowercase, hyphen-separated slugs of up to 90 characters; repair malformed slugs intentionally and redirect an old URL if it was previously published/indexed.
4. Check `/studio`, sign in with an existing Sanity project member, and verify editing/publishing. Keep its HTTP noindex header. The Studio shell is public; Sanity permissions protect editing. Verify the dataset/CORS configuration already used in production.
5. Check the production email provider variables: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`. Send one owner-controlled real enquiry after deployment and confirm delivery and reply-to behavior. The automated tests deliberately did not send mail.
6. Promote the checked preview through your existing deployment workflow. Keep apex `https://twostack.lk` primary; make sure hosting-level domain redirects do not conflict with the existing www redirect. Check homepage, AI, ERP, chatbot, blog, contact, sitemap, robots, social images and deleted POS URLs on the live domain.
7. Inspect/request indexing in GSC for the restored AI route and the currently unknown ERP, chatbot, services and real article URLs after they return correct live content. Submit/check `https://twostack.lk/sitemap.xml`. Review Page indexing, Manual Actions and Security Issues directly. An indexing request does not guarantee inclusion or a deadline.
8. Run mobile PageSpeed Insights against representative live pages. Use real-user Core Web Vitals when enough data exists; no performance score or field improvement is claimed by this handover.

The CMS error-handling change relies on previously generated ISR content during an outage. A first build or an uncached page still requires Sanity to be reachable. It prevents silent content replacement; it does not make the CMS unnecessary.

## SEO, AEO and GEO work that drives enquiries

The code improves crawlability, usable content, entity relationships and conversion paths. Google says its AI search features use the same SEO fundamentals, with no additional special optimization requirement. `llms.txt` is not a ranking or citation guarantee. The existing descriptive files were kept consistent rather than treated as a shortcut.

Start with the services you can demonstrate strongly. Based on the supplied portfolio and current offer, ecommerce and WhatsApp automation are reasonable initial commercial focuses; confirm that these match the work you actually want to sell.

| Timing | Work | Evidence to collect |
|---|---|---|
| Deployment week | Verify real contact delivery, live URLs and indexing eligibility; configure the existing analytics integration if desired | Successful delivery, correct canonicals, live sitemap, baseline service-page visits |
| Next two weeks | Improve two genuine case studies with the client's problem, your role, delivered scope, screenshots and permitted evidence | Approved work and specific implementation details; only measured outcomes you can substantiate |
| Following two weeks | Publish two useful buying-decision articles answering questions clients actually ask; link each to its matching service and relevant proof | Original examples, clear author identity and meaningful publication/update dates |
| Ongoing | Keep company profiles and contact details consistent; share relevant project evidence with suitable prospects through your own outreach | Qualified conversations, referral sources and proposals, not just page views |
| After 28 days of live changes | Compare equal-length GSC periods by service page and branded/nonbranded query; account for low sample sizes and seasonality | Impressions, clicks, CTR, indexing and qualified enquiries |

Useful article directions: how a Sri Lankan ecommerce business should scope payments/inventory integration; how a WhatsApp assistant handles stock, human handoff and multilingual enquiries. Explain limitations and ongoing costs honestly. Avoid producing many near-identical location/keyword pages or promising capabilities not delivered by the implementation.

The existing analytics hooks distinguish contact submissions, WhatsApp clicks and email clicks. A WhatsApp or email click is not a confirmed lead. Keep a simple record of enquiry source, requested service, qualification and proposal outcome. Use that to decide which service/content needs improvement. Search traffic and clients cannot be guaranteed by a code change alone.

## References

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: Removals and SafeSearch reports](https://support.google.com/webmasters/answer/9689846?hl=en)
- [Next.js: Incremental Static Regeneration](https://nextjs.org/docs/app/guides/incremental-static-regeneration)
- Search Console figures: the earlier OpenSEO inspection of `sc-domain:twostack.lk`, for the date range stated above.

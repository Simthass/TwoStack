import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Grain from "@/components/Grain";
import ContactForm from "@/components/contact/ContactForm";
import { Reveal } from "@/components/services/Reveal";
import { SITE } from "@/lib/site";
import { createMetadata, jsonLd, webPageSchema } from "@/lib/seo";

const path = "/contact";
const description =
  "Talk to TwoStack about your website, mobile app, online store, ERP or AI project. We work with clients worldwide from Sri Lanka.";

export const metadata: Metadata = createMetadata({
  title: "Contact TwoStack for Software Development",
  description,
  path,
});

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ service?: string | string[] }>;
}) {
  const { service } = await searchParams;
  const initialService = typeof service === "string" ? service : undefined;
  const schema = [
    webPageSchema({
      name: "Contact TwoStack",
      description,
      path,
      type: "ContactPage",
    }),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(schema) }}
      />
      <Grain />
      <Nav />
      <main className="min-h-screen bg-[#ffffff]">
        <section className="bg-[#000000] px-5 pb-16 pt-28 text-white sm:px-6 sm:pb-20 sm:pt-32 md:pt-40 lg:px-[35px]">
          <div className="mx-auto max-w-[1300px]">
            <Reveal>
              <p className="font-inter text-[12px] uppercase tracking-[0.16em] text-white/35">
                Work with us from anywhere
              </p>
              <h1 className="mt-5 max-w-5xl font-satoshi text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                Contact our software development team.
              </h1>
              <p className="mt-7 max-w-2xl font-inter text-base leading-7 text-white/56 sm:text-lg sm:leading-8">
                Tell us what your business needs or what you want to improve. We’ll help you decide whether a website, app, AI tool or another software solution is right for you.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-5 py-16 sm:px-6 md:py-24 lg:px-[35px]">
          <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <p className="font-inter text-[11px] uppercase tracking-[0.16em] text-black/40">
                  Direct contact
                </p>
                <div className="mt-6 border-t border-black/10">
                  <a
                    href={`mailto:${SITE.email}`}
                    className="group block border-b border-black/10 py-5"
                  >
                    <span className="font-inter text-[11px] text-black/35">
                      Email
                    </span>
                    <span className="mt-1 block font-satoshi text-xl font-medium text-black group-hover:underline">
                      {SITE.email}
                    </span>
                  </a>
                  <a
                    href={SITE.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border-b border-black/10 py-5"
                  >
                    <span className="font-inter text-[11px] text-black/35">
                      WhatsApp
                    </span>
                    <span className="mt-1 block font-satoshi text-xl font-medium text-black group-hover:underline">
                      {SITE.phoneDisplay}
                    </span>
                  </a>
                  <div className="border-b border-black/10 py-5">
                    <span className="font-inter text-[11px] text-black/35">
                      Location
                    </span>
                    <span className="mt-1 block font-satoshi text-xl font-medium text-black">
                      {SITE.location}
                    </span>
                  </div>
                </div>
                <p className="mt-6 max-w-sm font-inter text-sm leading-6 text-black/45">
                  We work with clients worldwide, including Sri Lanka. Tell us your country, time zone and when you are available to meet. We can plan, build and launch your project together online.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div>
                <div className="mb-8">
                  <p className="font-inter text-[11px] uppercase tracking-[0.16em] text-black/40">
                    Project brief
                  </p>
                  <h2 className="mt-3 font-satoshi text-[clamp(2rem,5vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-black">
                    Tell us about your project.
                  </h2>
                </div>
                <ContactForm initialService={initialService} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

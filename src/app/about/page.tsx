import ActionArrow from "@/components/ActionArrow";
import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { createMetadata, jsonLd, webPageSchema } from "@/lib/seo";

const description =
  "Meet TwoStack, a software development agency in Colombo, Sri Lanka, building websites, apps and AI tools for businesses worldwide.";
export const metadata: Metadata = createMetadata({
  title: "About Our Software Development Agency",
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd([
            webPageSchema({
              name: "About TwoStack",
              description,
              path: "/about",
              type: "AboutPage",
            }),
          ]),
        }}
      />
      <Nav />
      <main className="bg-white text-black">
        <header className="bg-black px-6 pb-24 pt-36 text-white lg:px-[35px]">
          <div className="mx-auto max-w-[1300px]">
            <p className="font-inter text-xs uppercase tracking-[0.16em] text-white/50">
              About
            </p>
            <h1 className="mt-8 max-w-5xl font-satoshi text-[clamp(3rem,7vw,6rem)] font-semibold leading-[1.02] tracking-tight">
              A software development agency for businesses worldwide.
            </h1>
            <p className="mt-8 max-w-2xl font-inter text-lg leading-8 text-white/65">
              TwoStack is an independent software development agency based in Colombo, Sri Lanka. We help businesses worldwide build websites, apps and software that make daily work easier.
            </p>
          </div>
        </header>
        <section className="mx-auto grid max-w-[1300px] gap-12 px-6 py-20 md:grid-cols-[.5fr_1fr] lg:px-[35px]">
          <p className="font-inter text-xs uppercase tracking-[0.15em] text-black/45">
            How we work
          </p>
          <div className="max-w-3xl">
            <h2 className="font-satoshi text-3xl font-semibold leading-tight md:text-5xl">
              Understand the work. Build the right system. Keep improving it.
            </h2>
            <p className="mt-8 font-inter text-base leading-8 text-black/65">
              A website may bring in a customer, but your team still needs to handle orders, payments and follow-ups. We understand those steps first, then build the websites, apps and tools that solve the problem.
            </p>
            <p className="mt-5 font-inter text-base leading-8 text-black/65">
              We agree on what to build, how much it will cost and how we will keep in touch. You see progress as we work, and we explain your options in plain language.
            </p>
          </div>
        </section>
        <section className="border-t border-black/10 px-6 py-16 lg:px-[35px]">
          <div className="mx-auto grid max-w-[1300px] gap-8 md:grid-cols-3">
            <div>
              <p className="font-inter text-xs uppercase text-black/45">
                Based in
              </p>
              <h3 className="mt-3 font-satoshi text-2xl font-semibold">
                Colombo, Sri Lanka
              </h3>
            </div>
            <div>
              <p className="font-inter text-xs uppercase text-black/45">Work</p>
              <h3 className="mt-3 font-satoshi text-2xl font-semibold">
                Worldwide, online and locally
              </h3>
            </div>
            <div>
              <p className="font-inter text-xs uppercase text-black/45">
                Our projects
              </p>
              <Link
                href="/portfolio"
                className="ts-text-action mt-3 block font-satoshi text-2xl font-semibold underline underline-offset-4"
              >
                Explore our work <ActionArrow />
              </Link>
            </div>
          </div>
        </section>
        <div className="border-t border-black/10 px-6 py-16 lg:px-[35px]">
          <div className="mx-auto flex max-w-[1300px] flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <h2 className="font-satoshi text-3xl font-semibold">
              Tell us what you are trying to improve.
            </h2>
            <Link
              href="/contact"
              className="ts-action ts-action--dark"
            >
              Start a conversation <ActionArrow />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

import ActionArrow from "@/components/ActionArrow";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/portfolio-data";

import { serviceStudySlugs } from "@/lib/content-links";
import { SERVICE_SCOPING } from "@/lib/service-scoping";

export default function ServiceEvidence({ slug }: { slug: string }) {
  const studies = serviceStudySlugs(slug).map((key) => CASE_STUDIES[key]);
  const scope = Object.hasOwn(SERVICE_SCOPING, slug) ? SERVICE_SCOPING[slug] : undefined;
  return (
    <section className="border-t border-black/10 bg-white px-5 py-16 sm:px-6 lg:px-[35px]">
      <div className="mx-auto max-w-[1100px]">
        {studies.length > 0 && (
          <>
            <h2 className="font-satoshi text-3xl font-semibold text-black">See the work behind this service.</h2>
            <p className="mt-4 font-inter leading-7 text-black/65">See what our clients needed and how we built their solutions.</p>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {studies.map((study) => (
                <Link key={study.slug} href={`/portfolio/${study.slug}`} className="group border border-black/15 p-6 hover:bg-black/5">
                  <h3 className="font-satoshi text-xl font-semibold text-black">{study.name}</h3>
                  <p className="mt-3 font-inter text-sm leading-6 text-black/65">{study.shortDescription}</p>
                  <span className="ts-text-action mt-5 block font-inter text-sm underline underline-offset-4">Read case study <ActionArrow /></span>
                </Link>
              ))}
            </div>
          </>
        )}
        <div className={studies.length ? "mt-14 border-t border-black/10 pt-10" : ""}>
          <h2 className="font-satoshi text-3xl font-semibold text-black">{scope?.question ?? "How much does development cost?"}</h2>
          <p className="mt-5 max-w-3xl font-inter leading-7 text-black/65">
            {scope?.answer ?? "We give you a quote based on the features and connections your business needs."}
          </p>
          {scope && <p className="mt-4 max-w-3xl font-inter leading-7 text-black/65">{scope.preparation}</p>}
          <Link href={`/contact?service=${encodeURIComponent(slug)}`} className="ts-action ts-action--dark mt-7">Discuss your requirements <ActionArrow /></Link>
        </div>
      </div>
    </section>
  );
}

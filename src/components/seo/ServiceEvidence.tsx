import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
            <p className="mt-4 font-inter leading-7 text-black/65">Explore the requirements, implementation and delivery stage documented in these case studies.</p>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              {studies.map((study) => (
                <Link key={study.slug} href={`/portfolio/${study.slug}`} className="border border-black/15 p-6 hover:bg-black/5">
                  <h3 className="font-satoshi text-xl font-semibold text-black">{study.name}</h3>
                  <p className="mt-3 font-inter text-sm leading-6 text-black/65">{study.shortDescription}</p>
                  <span className="mt-5 block font-inter text-sm underline underline-offset-4">Read case study <ArrowUpRight aria-hidden="true" size={16} className="inline-block" /></span>
                </Link>
              ))}
            </div>
          </>
        )}
        <div className={studies.length ? "mt-14 border-t border-black/10 pt-10" : ""}>
          <h2 className="font-satoshi text-3xl font-semibold text-black">{scope?.question ?? "How do we scope the cost and delivery?"}</h2>
          <p className="mt-5 max-w-3xl font-inter leading-7 text-black/65">
            {scope?.answer ?? "We quote for your requirements, integrations and delivery scope."}
          </p>
          {scope && <p className="mt-4 max-w-3xl font-inter leading-7 text-black/65">{scope.preparation}</p>}
          <Link href={`/contact?service=${encodeURIComponent(slug)}`} className="mt-7 inline-flex rounded-full bg-black px-6 py-3 font-inter text-sm text-white">Discuss your requirements <ArrowUpRight aria-hidden="true" size={16} className="inline-block" /></Link>
        </div>
      </div>
    </section>
  );
}

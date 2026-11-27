import { FAQS } from "@/lib/faq-data";

export default function FAQSection() {
  return (
    <section className="relative w-full border-t border-black/10 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6 md:px-12">
        <h2 className="mb-12 text-center font-satoshi text-3xl font-bold text-black md:mb-16 md:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>
        <div className="border-t border-black/10">
          {FAQS.map((faq) => (
            <details key={faq.id} className="group border-b border-black/10 py-5 md:py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-satoshi text-base font-semibold text-black md:text-lg">
                {faq.question}
                <span aria-hidden="true" className="text-black/50 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 whitespace-pre-line font-inter text-sm leading-relaxed text-black/60 md:text-base">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

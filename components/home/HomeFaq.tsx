import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { homeFaq } from "@/data/faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="section scroll-mt-20 bg-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="home-faq-heading" className="section-title">
            Frequently asked questions
          </h2>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <p className="section-lede max-w-md">
              Quick answers about RoofX, insurance jobs, homeowners,
              subcontractors, and Roof Copilot.
            </p>
            <Link
              href="/faqs"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-semibold text-navy-950 underline decoration-brand decoration-2 underline-offset-4"
            >
              See all questions
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Two independent columns (first half, second half), so questions keep
            their order when stacked on mobile and opening one answer never
            leaves a gap beside it. */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {[homeFaq.slice(0, Math.ceil(homeFaq.length / 2)), homeFaq.slice(Math.ceil(homeFaq.length / 2))].map(
            (column, col) => (
              <div key={col} className="flex flex-col gap-4">
                {column.map(({ question, answer }, row) => (
                  <details
                    key={question}
                    name="home-faq"
                    open={col === 0 && row === 0}
                    className="group rounded-[var(--round-lg)] border border-[var(--color-border)] bg-white transition-colors open:border-navy-900/20 open:bg-[var(--color-surface)]"
                  >
                    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-base font-bold text-navy-950 hover:text-brand-ink [&::-webkit-details-marker]:hidden">
                      {question}
                      <ChevronDown
                        aria-hidden
                        className="size-5 shrink-0 text-navy-900/60 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <p className="px-6 pb-6 text-base leading-relaxed text-[var(--color-text-muted)]">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

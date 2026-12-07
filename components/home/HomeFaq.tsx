import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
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
      className="relative isolate scroll-mt-28 overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <DotGridBackground />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2
            id="home-faq-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl"
          >
            Frequently asked <span className="text-brand">questions.</span>
          </h2>
          <p className="mt-4 max-w-sm text-base text-navy-900/75">
            Quick answers about RoofX, insurance jobs, homeowners,
            subcontractors, and Roof Copilot / AI.
          </p>
          <Link
            href="/faqs"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-navy-950 underline decoration-brand decoration-2 underline-offset-4"
          >
            See all questions
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>
        <div className="space-y-3">
          {homeFaq.map(({ question, answer }, index) => (
            <details
              key={question}
              name="home-faq"
              open={index === 0}
              className="group rounded-lg border border-navy-900/15 bg-white"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-lg px-6 py-4 text-base font-bold text-navy-950 hover:bg-public-panel [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-navy-900/60 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="px-6 pb-4 text-base leading-relaxed text-navy-900/75">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

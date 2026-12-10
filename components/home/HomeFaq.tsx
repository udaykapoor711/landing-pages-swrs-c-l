"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { homeFaq } from "@/data/faq";
import { useSectionReveal } from "@/components/home/use-home-motion";
import { cn } from "@/lib/utils";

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
  const sectionRef = useRef<HTMLElement>(null);
  const [openQuestion, setOpenQuestion] = useState<string | null>(
    homeFaq[0]?.question ?? null,
  );
  const baseId = useId();

  useSectionReveal(sectionRef, { stagger: 0.06, y: 20 });

  const mid = Math.ceil(homeFaq.length / 2);
  const columns = [homeFaq.slice(0, mid), homeFaq.slice(mid)];

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="home-faq-heading"
      className="section scroll-mt-20 bg-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container-x">
        <div className="flex flex-col gap-4">
          <h2 id="home-faq-heading" data-reveal className="section-title">
            Frequently asked questions
          </h2>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <p className="section-lede max-w-xl">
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
          {columns.map((column, col) => (
            <div key={col} className="flex flex-col gap-4">
              {column.map(({ question, answer }, row) => {
                const isOpen = openQuestion === question;
                const panelId = `${baseId}-panel-${col}-${row}`;
                return (
                  <div
                    key={question}
                    data-reveal
                    className={cn(
                      "rounded-[var(--round-lg)] border transition-colors duration-200",
                      isOpen
                        ? "border-navy-900/20 bg-[var(--color-surface)] shadow-resting"
                        : "border-[var(--color-border)] bg-white hover:border-navy-900/20",
                    )}
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() =>
                          setOpenQuestion((prev) => (prev === question ? null : question))
                        }
                        className="flex min-h-11 w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-bold text-navy-950 transition-colors hover:text-brand-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-950"
                      >
                        <span>{question}</span>
                        <ChevronDown
                          aria-hidden
                          className={cn(
                            "size-5 shrink-0 text-navy-900/60 transition-transform duration-300 ease-out",
                            isOpen && "rotate-180 text-brand-ink",
                          )}
                        />
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-6 text-base leading-relaxed text-[var(--color-text-muted)]">
                          {answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

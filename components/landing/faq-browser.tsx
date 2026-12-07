"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import type { FaqCategory } from "@/data/faq";

type FaqBrowserProps = { categories: FaqCategory[] };

export function FaqBrowser({ categories }: FaqBrowserProps) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const scrollTarget = useRef<string | null>(null);

  // After a question opens, bring it into view below the fixed navbar.
  useEffect(() => {
    const id = scrollTarget.current;
    if (!id) return;
    scrollTarget.current = null;
    const item = itemRefs.current.get(id);
    if (!item) return;
    const top = item.getBoundingClientRect().top;
    const navOffset = parseFloat(getComputedStyle(item).scrollMarginTop) || 0;
    if (top >= navOffset && item.getBoundingClientRect().bottom <= window.innerHeight) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    item.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  }, [openQuestion]);

  const toggleQuestion = (categoryIndex: number, index: number, open: boolean) => {
    if (open) {
      setOpenQuestion(null);
      return;
    }
    scrollTarget.current = `faq-${categoryIndex}-${index}`;
    setOpenQuestion(index);
  };

  const selectCategory = (index: number) => {
    setActiveCategory(index);
    setOpenQuestion(0);
  };

  return (
    <section className="relative isolate flex-1 bg-[#f370210d] px-5 pt-16 pb-10 sm:px-8 sm:pt-24 sm:pb-12">
      <DotGridBackground />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[280px_1fr] lg:gap-8">
        <nav
          aria-label="FAQ topics"
          className="rounded-[2rem] bg-white p-6 sm:p-8 lg:sticky lg:top-28 lg:self-start lg:px-7 lg:py-10"
        >
          <p className="text-2xl font-bold text-brand">FAQs</p>
          <ul className="mt-6 flex flex-col gap-1">
            {categories.map(({ title }, index) => {
              const active = index === activeCategory;
              return (
                <li key={title}>
                  <button
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => selectCategory(index)}
                    className={`flex min-h-12 w-full items-center border-l-2 py-2 pl-5 text-left text-base transition-colors ${
                      active
                        ? "border-brand font-semibold text-navy-950 underline decoration-1 underline-offset-4"
                        : "border-transparent text-navy-900/70 hover:text-navy-950"
                    }`}
                  >
                    {title}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div>
          {categories.map(({ title, questions }, categoryIndex) => (
            <div key={title} hidden={categoryIndex !== activeCategory}>
              <h2 className="text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-4xl">
                {title}
              </h2>
              <div className="mt-6 space-y-3">
                {questions.map(({ question, answer }, index) => {
                  const open = categoryIndex === activeCategory && index === openQuestion;
                  const id = `faq-${categoryIndex}-${index}`;
                  return (
                    <div
                      key={question}
                      ref={(node) => {
                        if (node) itemRefs.current.set(id, node);
                        else itemRefs.current.delete(id);
                      }}
                      className="scroll-mt-28 overflow-hidden rounded-2xl border border-brand/60 bg-white"
                    >
                      <h3>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`${id}-answer`}
                          onClick={() => toggleQuestion(categoryIndex, index, open)}
                          className={`flex min-h-16 w-full items-center justify-between gap-4 px-6 py-5 text-left text-lg font-bold transition-colors sm:px-7 ${
                            open
                              ? "bg-brand text-white"
                              : "text-navy-950 hover:bg-public-peach"
                          }`}
                        >
                          {question}
                          {open ? (
                            <Minus aria-hidden className="size-5 shrink-0" />
                          ) : (
                            <Plus aria-hidden className="size-5 shrink-0 text-brand" />
                          )}
                        </button>
                      </h3>
                      <div id={`${id}-answer`} hidden={!open}>
                        <p className="px-6 py-6 text-base leading-relaxed text-navy-900/75 sm:px-7">
                          {answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

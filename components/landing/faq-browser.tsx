"use client";

import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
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
    <section className="section flex-1 bg-white">
      <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
        <nav
          aria-label="FAQ topics"
          className="lg:sticky lg:top-24 lg:self-start"
        >
          <p className="text-sm font-semibold text-[var(--color-text-muted)]">Topics</p>
          <ul className="mt-3 flex gap-1 overflow-x-auto border-[var(--color-border)] pb-1 lg:flex-col lg:overflow-visible lg:border-l lg:pb-0">
            {categories.map(({ title }, index) => {
              const active = index === activeCategory;
              return (
                <li key={title}>
                  <button
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => selectCategory(index)}
                    className={`flex min-h-11 w-full items-center rounded-md px-3 py-2 text-left text-base whitespace-nowrap transition-colors lg:-ml-px lg:rounded-none lg:border-l-2 lg:pl-4 ${
                      active
                        ? "bg-[var(--color-surface)] font-semibold text-navy-950 lg:border-brand lg:bg-transparent"
                        : "text-navy-900/70 hover:text-navy-950 lg:border-transparent"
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
              <h2 className="section-title !text-[32px]">
                {title}
              </h2>
              <div className="mt-6 border-t border-[var(--color-border)]">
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
                      className="scroll-mt-24 border-b border-[var(--color-border)]"
                    >
                      <h3>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`${id}-answer`}
                          onClick={() => toggleQuestion(categoryIndex, index, open)}
                          className={`flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left text-base font-bold transition-colors sm:text-lg ${
                            open ? "text-navy-950" : "text-navy-950 hover:text-brand-ink"
                          }`}
                        >
                          {question}
                          {open ? (
                            <Minus aria-hidden className="size-5 shrink-0 text-brand" />
                          ) : (
                            <Plus aria-hidden className="size-5 shrink-0 text-navy-900/50" />
                          )}
                        </button>
                      </h3>
                      <div id={`${id}-answer`} hidden={!open}>
                        <p className="max-w-3xl pr-10 pb-6 text-base leading-relaxed text-[var(--color-text-muted)]">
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

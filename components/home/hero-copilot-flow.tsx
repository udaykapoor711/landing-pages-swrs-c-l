"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUp, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { heroStages, useHeroStage } from "@/components/home/hero-stage";
import heroContent from "@/data/hero.json";

const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-out [animation-fill-mode:both]";

/**
 * Hero visual: Roof Copilot walking one job through the RoofX lifecycle.
 * Each stage types a prompt, "thinks", answers with context and completes an action.
 */
export function HeroCopilotFlow() {
  const { avatar, name, job, thinkingLabel, liveLabel, placeholder } = heroContent.copilot;
  const ctx = useHeroStage();
  const stage = ctx?.stage ?? 0;
  const step = ctx?.step ?? 3;
  const animated = ctx?.animated ?? false;
  const current = heroStages[stage];
  const rootRef = useRef<HTMLDivElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const setPaused = ctx?.setPaused;

  // Pause while hovered (so people can read) or scrolled out of view.
  useEffect(() => {
    setPaused?.(hovered || offscreen);
  }, [hovered, offscreen, setPaused]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOffscreen(!entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Type the prompt into the input bar without re-rendering per character.
  useEffect(() => {
    if (!animated || step !== 0 || !typedRef.current) return;
    const node = typedRef.current;
    const text = current.prompt;
    const duration = 700;
    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const count = Math.min(
        text.length,
        Math.round(((now - started) / duration) * text.length),
      );
      node.textContent = text.slice(0, count);
      if (count < text.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animated, step, current.prompt]);

  const showPrompt = step >= 1;
  const thinking = step === 1;
  const showAnswer = step >= 2;
  const showAction = step >= 3;
  const typing = animated && step === 0;
  const progress = stage / Math.max(1, heroStages.length - 1);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-raised"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-navy-900/10 px-4 py-4 sm:px-6">
        <Image
          src={avatar}
          alt=""
          width={40}
          height={40}
          className={cn(
            "size-10 shrink-0 rounded-full bg-brand/10 object-contain ring-2 transition-[box-shadow] duration-200",
            thinking ? "ring-brand" : "ring-white",
          )}
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy-950">{name}</p>
          <p className="truncate text-xs text-navy-900/75">{job}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-public-success-panel px-3 py-1 text-xs font-bold text-public-success">
          <span className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-public-success motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-public-success" />
          </span>
          {thinking ? thinkingLabel : liveLabel}
        </span>
      </div>

      {/* Lifecycle rail */}
      <div className="px-2 pt-4 pb-2 sm:px-4">
        <div className="relative">
          <div
            aria-hidden
            className="absolute top-6 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-navy-900/10"
            style={{ insetInline: `${50 / heroStages.length}%` }}
          >
            <div
              className="h-full origin-left rounded-full bg-brand transition-transform duration-300 ease-out will-change-transform"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
          <ol
            className="relative grid"
            style={{ gridTemplateColumns: `repeat(${heroStages.length}, minmax(0, 1fr))` }}
          >
            {heroStages.map((item, index) => {
              const Icon = item.icon;
              const active = index === stage;
              const done = index < stage;
              return (
                <li key={item.word} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => ctx?.goTo(index)}
                    aria-current={active ? "step" : undefined}
                    aria-label={`Show ${item.label} step`}
                    className="group flex min-h-11 w-full flex-col items-center gap-1 rounded-md py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950"
                  >
                    <span
                      className={cn(
                        "relative z-10 grid size-8 place-items-center rounded-full ring-4 ring-white transition-colors duration-200 ease-out",
                        active
                          ? "bg-brand text-navy-950"
                          : done
                            ? "bg-public-peach text-brand-ink"
                            : "bg-public-panel text-navy-900/60 group-hover:text-navy-950",
                      )}
                    >
                      {done ? (
                        <Check aria-hidden className="size-4" strokeWidth={3} />
                      ) : (
                        <Icon aria-hidden className="size-4" />
                      )}
                    </span>
                    <span
                      className={cn(
                        "hidden text-xs font-semibold whitespace-nowrap transition-colors sm:block",
                        active ? "text-navy-950" : "text-navy-900/75",
                      )}
                    >
                      {item.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Conversation */}
      <div className="relative h-80 space-y-3 overflow-hidden bg-public-panel px-4 py-4 sm:h-64 sm:px-6">
        {showPrompt && (
          <div key={`q-${stage}`} className={cn("flex justify-end", enter)}>
            <p className="max-w-[80%] rounded-md rounded-br-sm bg-navy-950 px-4 py-2 text-sm font-medium text-white">
              {current.prompt}
            </p>
          </div>
        )}

        {thinking && (
          <div className={cn("flex items-center gap-2", enter)}>
            <span className="flex items-center gap-1 rounded-md rounded-bl-sm bg-white px-4 py-3 ring-1 ring-navy-900/10">
              {[0, 150, 300].map((delay) => (
                <span
                  key={delay}
                  className="size-1.5 rounded-full bg-brand motion-safe:animate-pulse"
                  style={{ animationDelay: `${delay}ms` }}
                />
              ))}
            </span>
            <span className="text-xs font-semibold text-navy-900/75">
              Checking {current.label.toLowerCase()} records…
            </span>
          </div>
        )}

        {showAnswer && (
          <div
            key={`a-${stage}`}
            className={cn(
              "max-w-[90%] rounded-md rounded-bl-sm bg-white p-4 shadow-resting ring-1 ring-navy-900/10",
              enter,
            )}
          >
            <p className="text-sm leading-snug text-navy-900">
              {current.answer}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {current.chips.map((chip, index) => (
                <span
                  key={chip}
                  className={cn(
                    "rounded-full px-2 py-1 text-xs font-bold",
                    index === 0
                      ? "bg-brand/10 text-brand-ink"
                      : "bg-public-panel text-navy-900",
                    enter,
                  )}
                  style={{ animationDelay: `${150 + index * 120}ms` }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        )}

        {showAction && (
          <div
            key={`d-${stage}`}
            className={cn(
              "inline-flex items-center gap-2 rounded-full bg-public-success-panel py-1 pr-4 pl-1 text-xs font-bold text-public-success",
              enter,
            )}
          >
            <span className="grid size-6 place-items-center rounded-full bg-public-success text-white">
              <Check aria-hidden className="size-3" strokeWidth={3} />
            </span>
            {current.action}
          </div>
        )}

        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-linear-to-t from-public-panel to-transparent"
        />
      </div>

      {/* Prompt bar */}
      <div className="border-t border-navy-900/10 px-4 py-3 sm:px-6">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full bg-white py-1 pr-1 pl-4 ring-1 transition-[box-shadow] duration-200",
            typing ? "ring-brand" : "ring-navy-900/10",
          )}
        >
          <span className="min-w-0 flex-1 truncate text-sm">
            {typing ? (
              <>
                <span ref={typedRef} className="text-navy-950" />
                <span
                  aria-hidden
                  className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-navy-950 motion-safe:animate-pulse"
                />
              </>
            ) : (
              <span className="text-navy-900/75">{placeholder}</span>
            )}
          </span>
          <span
            aria-hidden
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-200",
              typing ? "bg-brand text-navy-950" : "bg-navy-900/10 text-navy-900/60",
            )}
          >
            <ArrowUp className="size-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

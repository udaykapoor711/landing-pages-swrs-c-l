"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  BadgeCheck,
  CalendarClock,
  CalendarDays,
  ClipboardCheck,
  FileText,
  ListChecks,
  Receipt,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import heroContent from "@/data/hero.json";

const icons = new Map<string, LucideIcon>([
  ["clipboard-check", ClipboardCheck],
  ["calendar-clock", CalendarClock],
  ["shield-check", ShieldCheck],
  ["file-text", FileText],
  ["calendar-days", CalendarDays],
  ["list-checks", ListChecks],
  ["badge-check", BadgeCheck],
  ["receipt", Receipt],
]);

// Resolve icons once at module scope so components are never created during render.
const modules = heroContent.workspace.modules.map((module) => ({
  ...module,
  Icon: icons.get(module.icon) ?? FileText,
}));

const toneClass: Record<string, string> = {
  success: "bg-public-success-panel text-public-success",
  brand: "bg-brand/10 text-brand",
  neutral: "bg-public-panel text-navy-900",
};

const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200 motion-safe:ease-out [animation-fill-mode:both]";

const cycleMs = 2600;
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Hero visual: a RoofX workspace that steps through the app's modules,
 * showing a few live-looking records for each one.
 */
export function HeroWorkspace() {
  const { title, subtitle } = heroContent.workspace;
  const animated = useSyncExternalStore(
    subscribeReducedMotion,
    () => !window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) =>
      setOffscreen(!entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Step through modules; pause while hovered (so people can read) or offscreen.
  useEffect(() => {
    if (!animated || hovered || offscreen) return;
    const id = window.setTimeout(
      () => setActive((active + 1) % modules.length),
      cycleMs,
    );
    return () => window.clearTimeout(id);
  }, [animated, hovered, offscreen, active]);

  const current = modules[active];

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-raised"
    >
      {/* Window bar */}
      <div className="flex items-center gap-3 border-b border-navy-900/10 px-4 py-3 sm:px-6">
        <span aria-hidden className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-navy-900/15" />
          <span className="size-2.5 rounded-full bg-navy-900/15" />
          <span className="size-2.5 rounded-full bg-navy-900/15" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy-950">{title}</p>
          <p className="truncate text-xs text-navy-900/75">{subtitle}</p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full bg-public-success-panel px-3 py-1 text-xs font-bold text-public-success">
          <span className="relative flex size-2">
            <span className="absolute inset-0 rounded-full bg-public-success motion-safe:animate-ping" />
            <span className="relative size-2 rounded-full bg-public-success" />
          </span>
          Live
        </span>
      </div>

      <div className="grid sm:grid-cols-[11rem_minmax(0,1fr)]">
        {/* Module sidebar */}
        <nav aria-label="RoofX modules" className="border-navy-900/10 sm:border-r">
          <ul className="flex gap-1 overflow-x-auto p-2 sm:block sm:space-y-0 sm:p-0">
            {modules.map((item, index) => {
              const Icon = item.Icon;
              const isActive = index === active;
              return (
                <li key={item.label} className="shrink-0 sm:border-b sm:border-navy-900/10 sm:last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setActive(index)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-2 rounded-md px-3 text-left text-xs font-semibold whitespace-nowrap transition-colors duration-200 sm:rounded-none sm:px-4 sm:text-sm",
                      "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-950",
                      isActive
                        ? "bg-public-peach text-navy-950 sm:shadow-[inset_3px_0_0_var(--color-brand)]"
                        : "text-navy-900/75 hover:bg-public-panel hover:text-navy-950",
                    )}
                  >
                    <Icon
                      aria-hidden
                      className={cn("size-4 shrink-0", isActive ? "text-brand" : "text-navy-900/50")}
                    />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Module panel */}
        <div className="flex min-h-72 flex-col bg-public-panel p-4 sm:p-6">
          <div key={`h-${active}`} className={cn("flex items-center gap-3", enter)}>
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-brand/10 text-brand">
              <current.Icon aria-hidden className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-navy-950">{current.label}</p>
              <p className="text-xs text-navy-900/75">{current.metric}</p>
            </div>
          </div>

          <ul className="mt-4 space-y-2">
            {current.rows.map((row, index) => (
              <li
                key={`${active}-${row.title}`}
                className={cn(
                  "flex items-center gap-3 rounded-md bg-white px-4 py-3 shadow-resting ring-1 ring-navy-900/10",
                  enter,
                )}
                style={{ animationDelay: `${80 + index * 90}ms` }}
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy-950">{row.title}</p>
                  <p className="truncate text-xs text-navy-900/75">{row.detail}</p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-1 text-xs font-bold",
                    toneClass[row.tone] ?? toneClass.neutral,
                  )}
                >
                  {row.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

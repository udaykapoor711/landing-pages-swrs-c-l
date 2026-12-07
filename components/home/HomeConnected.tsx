"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CircleDollarSign,
  ClipboardCheck,
  GraduationCap,
  House,
  SlidersHorizontal,
} from "lucide-react";

type Area = {
  label: string;
  detail: string;
  icon?: LucideIcon;
  avatar?: string;
};

/* Left rail: the work. Right rail: the people and tools around it. */
const left: Area[] = [
  { label: "Leads & sales", detail: "Retail and insurance leads", icon: BriefcaseBusiness },
  { label: "Projects & jobs", detail: "Every job tracked stage by stage", icon: ClipboardCheck },
  { label: "Scheduling & field", detail: "Appointments, tasks, and inspections", icon: CalendarDays },
  { label: "Finance & billing", detail: "Proposals, change orders, and invoices", icon: CircleDollarSign },
];

const right: Area[] = [
  { label: "Homeowner portal", detail: "Review, sign, and message from a link", icon: House },
  { label: "Team learning", detail: "Courses, videos, and assessments", icon: GraduationCap },
  { label: "Company setup", detail: "Templates, catalogs, and permissions", icon: SlidersHorizontal },
  { label: "Roof Copilot / AI", detail: "Prepares actions you approve", avatar: "/copilot-avatar.png" },
];

/* Signals alternate sides: left 1, right 1, left 2, right 2 ... */
const order = left.flatMap((area, i) => [area, right[i]]);
const STEP_MS = 1400;

function AreaIcon({ area, active }: { area: Area; active: boolean }) {
  const Icon = area.icon;
  return (
    <span
      className={`grid size-10 shrink-0 place-items-center overflow-hidden rounded-md transition-colors duration-200 ${
        active ? "bg-brand text-navy-950" : "bg-brand/10 text-brand"
      }`}
    >
      {Icon ? (
        <Icon aria-hidden className="size-5" />
      ) : (
        <Image src={area.avatar!} alt="" width={40} height={40} className="size-full object-cover" />
      )}
    </span>
  );
}

function AreaCard({
  area,
  side,
  active,
  pulseKey,
  onHover,
}: {
  area: Area;
  side: "left" | "right";
  active: boolean;
  pulseKey: number;
  onHover: (on: boolean) => void;
}) {
  return (
    <li
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      className="relative"
    >
      <div
        className={`flex h-full items-center gap-4 rounded-lg bg-white p-4 ring-1 transition-[box-shadow] duration-200 ${
          active ? "shadow-raised ring-brand" : "shadow-resting ring-navy-900/10"
        }`}
      >
        <AreaIcon area={area} active={active} />
        <span className="min-w-0">
          <span className="block text-sm font-bold text-navy-950">{area.label}</span>
          <span className="mt-1 block text-sm leading-snug text-navy-900/75">{area.detail}</span>
        </span>
      </div>

      {/* Rail to the workspace, desktop only */}
      <span
        aria-hidden
        className={`absolute top-1/2 hidden h-px w-16 lg:block ${
          side === "left" ? "left-full" : "right-full"
        } ${active ? "bg-brand/50" : "bg-navy-900/15"} transition-colors duration-200`}
      >
        {active && (
          <span
            key={pulseKey}
            className={`flow-pulse absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-brand ${
              side === "left" ? "flow-pulse--ltr" : "flow-pulse--rtl"
            }`}
          />
        )}
      </span>
    </li>
  );
}

export default function HomeConnected() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(-1);
  const [hovered, setHovered] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.3,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Step through the areas while the section is on screen. Pauses on hover. */
  useEffect(() => {
    if (!inView || reduced || hovered) return;
    const timer = window.setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => window.clearInterval(timer);
  }, [inView, reduced, hovered]);

  const cycle = order.length + 2; // two quiet beats with every row lit
  const position = step < 0 ? -1 : step % cycle;
  const autoLabel = position >= 0 && position < order.length ? order[position].label : null;
  const activeLabel = hovered ?? autoLabel;
  const isLit = (label: string) =>
    reduced || position >= order.length || order.findIndex((a) => a.label === label) <= position;

  const card = (area: Area, side: "left" | "right") => (
    <AreaCard
      key={area.label}
      area={area}
      side={side}
      active={activeLabel === area.label}
      pulseKey={step}
      onHover={(on) => setHovered(on ? area.label : null)}
    />
  );

  return (
    <section
      aria-labelledby="connected-heading"
      className="relative isolate bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <h2
            id="connected-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
          >
            Every part of the job, <span className="text-brand">connected.</span>
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-navy-900/75 sm:text-lg">
            From the first lead to the final invoice, RoofX brings your office,
            crews, and homeowners into one clear view.
          </p>
        </div>

        <div
          ref={rootRef}
          className="mt-12 grid gap-4 lg:grid-cols-[1fr_minmax(0,320px)_1fr] lg:gap-16"
        >
          <ul className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
            {left.map((area) => card(area, "left"))}
          </ul>

          {/* The workspace every area feeds into */}
          <div className="order-1 flex flex-col rounded-lg bg-navy-950 p-6 text-white lg:order-2">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-md bg-white">
                <svg viewBox="20 40 470 200" role="img" aria-label="RoofX" className="w-7">
                  <path
                    d="M42 203H125L213 61L298 203H316M392 203H422"
                    fill="none"
                    stroke="#121D5B"
                    strokeWidth={32}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M325 200L355 146L385 200"
                    fill="none"
                    stroke="var(--color-brand)"
                    strokeWidth={30}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx={456} cy={203} r={24} fill="var(--color-brand)" />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-bold">RoofX workspace</span>
                <span className="block text-xs text-white/75">One place for the whole job</span>
              </span>
            </div>

            <ul className="mt-6 grid flex-1 content-between gap-1 border-t border-white/10 pt-4">
              {order.map((area) => {
                const lit = isLit(area.label);
                const active = activeLabel === area.label;
                return (
                  <li
                    key={area.label}
                    className={`flex items-center justify-between gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                      active ? "bg-white/10 text-white" : lit ? "text-white/90" : "text-white/55"
                    }`}
                  >
                    {area.label}
                    <span
                      aria-hidden
                      className={`grid size-5 place-items-center rounded-full transition-colors duration-200 ${
                        lit ? "bg-brand text-navy-950" : "ring-1 ring-white/25"
                      }`}
                    >
                      {lit && <Check className="size-3" strokeWidth={3} />}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <ul className="order-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {right.map((area) => card(area, "right"))}
          </ul>
        </div>
      </div>
    </section>
  );
}

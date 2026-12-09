"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type Row = { title: string; detail: string; status: string; tone: "success" | "brand" | "neutral" };

type Step = {
  label: string;
  title: string;
  body: string;
  photo: { src: string; alt: string; position?: string };
  card: { heading: string; metric: string; rows: Row[] };
};

const steps: Step[] = [
  {
    label: "Capture",
    title: "Never lose a lead again",
    body: "Every call, door knock, and referral lands in one pipeline with an owner and a next step.",
    photo: {
      src: "/brand/pexels-rstephens-33404248.jpg",
      alt: "A roofer nailing new asphalt shingles onto a roof.",
    },
    card: {
      heading: "New leads",
      metric: "5 this week",
      rows: [
        { title: "Patel residence", detail: "Insurance · Hail damage", status: "Urgent", tone: "brand" },
        { title: "Nguyen residence", detail: "Retail · Full re-roof", status: "Assigned", tone: "neutral" },
        { title: "Brooks residence", detail: "Referral · Repair", status: "Booked", tone: "success" },
      ],
    },
  },
  {
    label: "Inspect",
    title: "Inspections the whole office can see",
    body: "Photos, notes, and findings are saved straight to the job, so sales never has to ask the field twice.",
    photo: {
      src: "/brand/pexels-ennis-zhu-511510942-16209099.jpg",
      alt: "A roofer in a safety harness inspecting a tiled roof.",
    },
    card: {
      heading: "Inspections",
      metric: "6 today",
      rows: [
        { title: "Miller residence", detail: "North slope shingle damage", status: "Photos added", tone: "success" },
        { title: "Patel residence", detail: "Hail damage check", status: "2:00 PM", tone: "brand" },
        { title: "Ortiz residence", detail: "Attic leak trace", status: "Report ready", tone: "neutral" },
      ],
    },
  },
  {
    label: "Propose",
    title: "Turn the insurance scope into a proposal",
    body: "Upload the carrier's scope and get line items to review, then send it for e-signature.",
    photo: {
      src: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
      alt: "Two roofers in high-visibility shirts working on a shingle roof.",
    },
    card: {
      heading: "Proposals",
      metric: "$41k pending",
      rows: [
        { title: "Miller residence", detail: "Full replacement · $18.4k", status: "Signed", tone: "success" },
        { title: "Nguyen residence", detail: "Re-roof · $12.9k", status: "Viewed", tone: "brand" },
        { title: "Brooks residence", detail: "Repair · $9.6k", status: "Draft", tone: "neutral" },
      ],
    },
  },
  {
    label: "Build",
    title: "Jobs, materials, and dates on one calendar",
    body: "Schedule tear-offs and installs, assign your team or subcontractors, and track every task to done.",
    photo: {
      src: "/brand/pexels-jim-mclain-195344095-11467876.jpg",
      alt: "Roofers laying clay tiles across a large roof.",
    },
    card: {
      heading: "Scheduled jobs",
      metric: "5 next 7 days",
      rows: [
        { title: "Miller residence", detail: "Tear-off · Team A", status: "Thu", tone: "brand" },
        { title: "Ortiz residence", detail: "Gutter install · Team B", status: "Fri", tone: "neutral" },
        { title: "Patel residence", detail: "Leak repair · Team A", status: "Mon", tone: "neutral" },
      ],
    },
  },
  {
    label: "Get paid",
    title: "Close out and get paid faster",
    body: "Final photos, homeowner sign-off, and the invoice go out together, with change orders already included.",
    photo: {
      src: "/brand/crew-brick-house-roof.jpg",
      alt: "A roofing team finishing the roof of a brick house.",
      position: "object-[40%_center]",
    },
    card: {
      heading: "Finance",
      metric: "$24.7k collected",
      rows: [
        { title: "Miller residence", detail: "Final invoice · $18.4k", status: "Paid", tone: "success" },
        { title: "Nguyen residence", detail: "Deposit · $3.2k", status: "Due Fri", tone: "brand" },
        { title: "Patel residence", detail: "Repair invoice · $2.1k", status: "Sent", tone: "neutral" },
      ],
    },
  },
];

const toneClass: Record<Row["tone"], string> = {
  success: "bg-public-success-panel text-public-success",
  brand: "bg-brand/10 text-brand-ink",
  neutral: "bg-[var(--color-surface)] text-navy-900",
};

const STEP_MS = 6000;

export default function HomeExplorer() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [playing, active]);

  const step = steps[active];

  return (
    <section
      aria-labelledby="explorer-heading"
      className="section bg-dots-dark bg-navy-950 text-white"
    >
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="explorer-heading" className="section-title max-w-xl !text-white">
            From first knock to <span className="text-brand-strong">final payment.</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
            Five stages, one record. Here&apos;s how a roof moves through RoofX,
            and why nothing falls through the cracks between them.
          </p>
        </div>

        <div
          ref={rootRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12"
        >
          <ol className="border-t border-white/15">
            {steps.map((s, i) => {
              const selected = i === active;
              return (
                <li key={s.label} className="relative border-b border-white/15">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={selected}
                    aria-controls="explorer-panel"
                    className="flex w-full items-baseline py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block text-lg font-bold transition-colors md:text-xl",
                          selected ? "text-white" : "text-white/55 hover:text-white/85",
                        )}
                      >
                        {s.title}
                      </span>
                      {selected && (
                        <span className="mt-2 block text-base leading-relaxed text-white/70 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
                          {s.body}
                        </span>
                      )}
                    </span>
                  </button>
                  {selected && (
                    <span aria-hidden className="absolute -bottom-px left-0 h-0.5 w-full overflow-hidden">
                      <span
                        key={`${active}-${playing}`}
                        className={cn("block h-full bg-brand", playing ? "explorer-progress" : "w-full")}
                        style={{ animationDuration: `${STEP_MS}ms` }}
                      />
                    </span>
                  )}
                </li>
              );
            })}
          </ol>

          <div
            id="explorer-panel"
            className="relative isolate min-h-[420px] overflow-hidden rounded-[var(--round-xl)] bg-navy-900 lg:min-h-[520px]"
          >
            {steps.map((s, i) => (
              <Image
                key={s.photo.src}
                src={s.photo.src}
                alt={i === active ? s.photo.alt : ""}
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className={cn(
                  "-z-10 object-cover transition-opacity duration-400",
                  s.photo.position ?? "object-center",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              />
            ))}

            <div
              key={active}
              className="absolute inset-x-4 bottom-4 rounded-2xl bg-white p-4 text-navy-950 shadow-raised sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[400px] sm:p-5 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-300"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold">{step.card.heading}</p>
                <p className="text-xs text-navy-900/70">{step.card.metric}</p>
              </div>
              <ul className="mt-3 space-y-2">
                {step.card.rows.map((row) => (
                  <li
                    key={row.title}
                    className="flex items-center gap-3 rounded-lg bg-[var(--color-surface)] px-3 py-2.5"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{row.title}</span>
                      <span className="block truncate text-xs text-navy-900/70">{row.detail}</span>
                    </span>
                    <span className={cn("shrink-0 rounded-full px-2 py-1 text-xs font-bold", toneClass[row.tone])}>
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

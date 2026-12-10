"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  FileText,
  PenLine,
  Sparkles,
  Workflow,
} from "lucide-react";
import { prefersReducedMotion, useSectionReveal } from "@/components/home/use-home-motion";
import { cn } from "@/lib/utils";

const timelineEvents = [
  { label: "Lead captured", detail: "Call logged · Assigned to Jake", time: "Mon 9:12 AM" },
  { label: "Inspection saved", detail: "14 photos · North slope hail", time: "Mon 2:40 PM" },
  { label: "Scope & proposal signed", detail: "Miller residence · $18,400", time: "Tue 11:05 AM" },
  { label: "Final invoice settled", detail: "Paid online · Receipt archived", time: "Fri 4:20 PM" },
];

const scopeLines = [
  { name: "Remove comp. shingles", rcv: "$4,210", acv: "$4,210" },
  { name: "Laminated shingles", rcv: "$11,860", acv: "$9,490" },
  { name: "Drip edge & ridge vent", rcv: "$2,330", acv: "$1,610" },
];

const workflowNodes = [
  { step: "Trigger", title: "Inspection saved", meta: "North slope photos added", Icon: Camera },
  { step: "AI Step", title: "Draft scope proposal", meta: "Roof Copilot parses PDF", Icon: Sparkles },
  { step: "Action", title: "Send e-sign link", meta: "Homeowner signs online", Icon: PenLine },
];

const fieldPhotos = [
  {
    src: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
    alt: "Two roofers in safety harnesses measuring a shingle roof.",
    tag: "Ridge measure",
  },
  {
    src: "/brand/pexels-rstephens-33404248.jpg",
    alt: "Roofer nailing black asphalt shingles.",
    tag: "Install progress",
  },
  {
    src: "/brand/crew-brick-house-roof.jpg",
    alt: "Roofing crew completing a brick home roof.",
    tag: "Final walk",
  },
];

export default function HomeStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeEvent, setActiveEvent] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  useSectionReveal(sectionRef, { stagger: 0.08, y: 24 });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveEvent((prev) => (prev + 1) % timelineEvents.length);
      setActiveNode((prev) => (prev + 1) % workflowNodes.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="statement-heading"
      className="section border-b border-navy-900/8 bg-[#fafbfd]"
    >
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="statement-heading" data-reveal className="section-title">
            Stop running your business on{" "}
            <span className="text-brand-strong">five different apps.</span>
          </h2>
          <p data-reveal className="section-lede mx-auto mt-4 max-w-2xl">
            RoofX keeps your leads, inspections, insurance scopes, teams, and
            invoices connected on one record per job.
          </p>
        </div>

        {/* Twenty-inspired architectural 12-column bento grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: One record per job */}
          <article
            data-reveal
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-shadow duration-300 hover:shadow-resting sm:p-7 lg:col-span-7"
          >
            <div>
              <h3 className="text-xl font-bold text-navy-950">
                One record per job, from knock to payout
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--color-text-muted)]">
                Photos, notes, scopes, change orders, and invoices stay with the
                job instead of disappearing into someone&apos;s inbox.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-navy-900/8 bg-[#fafbfd] p-4">
              <div className="space-y-2">
                {timelineEvents.map((ev, idx) => {
                  const isActive = idx === activeEvent;
                  return (
                    <div
                      key={ev.label}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-xs transition-all duration-300",
                        isActive
                          ? "border-brand/35 bg-white shadow-[0_2px_8px_rgb(0_35_90/6%)]"
                          : "border-transparent bg-white/60 text-navy-900/70",
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "grid size-5 shrink-0 place-items-center rounded-full transition-colors",
                            isActive
                              ? "bg-brand text-white"
                              : "bg-public-success-panel text-public-success",
                          )}
                        >
                          <Check aria-hidden="true" className="size-3" strokeWidth={2.75} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-bold text-navy-950">{ev.label}</p>
                          <p className="truncate text-[11px] text-[var(--color-text-muted)]">
                            {ev.detail}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-navy-900/50">
                        {ev.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>

          {/* Card 2: Insurance scope parser */}
          <article
            data-reveal
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-shadow duration-300 hover:shadow-resting sm:p-7 lg:col-span-5"
          >
            <div>
              <h3 className="text-xl font-bold text-navy-950">
                Built for insurance work
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Parse the carrier&apos;s scope into clean line items and track
                every supplement alongside the claim.
              </p>
            </div>

            <div className="relative mt-6 overflow-hidden rounded-xl border border-navy-900/10 bg-[#fafbfd] p-4">
              <div className="flex items-center justify-between border-b border-navy-900/8 pb-2.5 text-xs">
                <span className="flex items-center gap-1.5 font-bold text-navy-950">
                  <FileText aria-hidden="true" className="size-3.5 text-brand" />
                  Carrier scope.pdf
                </span>
                <span className="rounded-full bg-public-success-panel px-2 py-0.5 text-[11px] font-bold text-public-success">
                  Parsed
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {scopeLines.map((line) => (
                  <div
                    key={line.name}
                    className="flex items-center justify-between rounded-md bg-white px-3 py-2 text-xs ring-1 ring-navy-900/8"
                  >
                    <span className="truncate font-semibold text-navy-950">
                      {line.name}
                    </span>
                    <span className="ml-2 shrink-0 font-mono text-[11px] text-navy-900/70">
                      RCV {line.rcv}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Card 3: Field-to-office photo sync */}
          <article
            data-reveal
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-shadow duration-300 hover:shadow-resting sm:p-7 lg:col-span-5"
          >
            <div>
              <h3 className="text-xl font-bold text-navy-950">
                Photos straight from the roof
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Field crews upload photos directly to the job so sales and
                production never chase text threads.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {fieldPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-navy-950 ring-1 ring-navy-900/10"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="180px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-1.5 bottom-1.5 truncate rounded-md bg-navy-950/80 px-2 py-1 text-center text-[10px] font-semibold text-white backdrop-blur-xs">
                    {photo.tag}
                  </span>
                </div>
              ))}
            </div>
          </article>

          {/* Card 4: Twenty-style Visual Job Automations */}
          <article
            data-reveal
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-6 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-shadow duration-300 hover:shadow-resting sm:p-7 lg:col-span-7"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-navy-950">
                  Everyone in the loop automatically
                </h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--color-text-muted)]">
                  Subcontractors get their own portal. Homeowners review and sign
                  from a shared link — no account or password required.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-navy-950 ring-1 ring-navy-900/10">
                <Workflow aria-hidden="true" className="size-3.5 text-brand" />
                Live flow
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-navy-900/8 bg-dots bg-[#fafbfd] p-4 sm:grid-cols-3 sm:items-center">
              {workflowNodes.map(({ step, title, meta, Icon }, idx) => {
                const isCurrent = idx === activeNode;
                return (
                  <div key={title} className="relative flex items-center gap-3">
                    <div
                      className={cn(
                        "flex-1 rounded-xl border bg-white p-3.5 transition-all duration-300",
                        isCurrent
                          ? "border-brand shadow-[0_8px_20px_-6px_rgb(243_112_33/25%)] ring-1 ring-brand/30"
                          : "border-navy-900/10",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold tracking-wider text-navy-900/50 uppercase">
                          {step}
                        </span>
                        <span
                          className={cn(
                            "grid size-6 place-items-center rounded-md transition-colors",
                            isCurrent
                              ? "bg-brand text-white"
                              : "bg-[var(--color-surface)] text-navy-950",
                          )}
                        >
                          <Icon aria-hidden="true" className="size-3.5" />
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-bold text-navy-950">{title}</p>
                      <p className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                        {meta}
                      </p>
                    </div>
                    {idx < workflowNodes.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden size-4 shrink-0 text-navy-900/35 sm:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

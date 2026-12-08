"use client";

import Image from "next/image";
import {
  BadgeCheck,
  Check,
  FileText,
  Mic,
  PenLine,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStepper } from "@/components/features/use-stepper";

/* Shared bits ------------------------------------------------------ */

const enter =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-300 motion-safe:ease-out [animation-fill-mode:both]";

function WindowBar({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 border-b border-navy-900/10 px-4 py-3">
      <span className="flex gap-1.5">
        <span className="size-2.5 rounded-full bg-navy-900/15" />
        <span className="size-2.5 rounded-full bg-navy-900/15" />
        <span className="size-2.5 rounded-full bg-navy-900/15" />
      </span>
      <p className="min-w-0 flex-1 truncate text-sm font-bold text-navy-950">
        {title}
      </p>
      {children}
    </div>
  );
}

/** Decorative mockup wrapper: one accessible label, contents hidden from AT. */
function Mock({
  label,
  className,
  innerRef,
  children,
}: {
  label: string;
  className?: string;
  innerRef?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <div ref={innerRef} role="img" aria-label={label} className={className}>
      <div aria-hidden="true" className="h-full">
        {children}
      </div>
    </div>
  );
}

/* Work Sequence board -------------------------------------------- */

const stages = [
  "Lead",
  "Inspection",
  "Proposal",
  "Signed",
  "In progress",
  "Paid in full",
];
const ghosts = [3, 2, 2, 1, 2, 1];

export function PipelineMock() {
  const { ref, step } = useStepper(stages.length, 1500);

  return (
    <Mock
      innerRef={ref}
      label="A pipeline board with six stages, from Lead to Paid in full. One project card moves across the stages."
      className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-raised"
    >
      <WindowBar title="Work Sequence">
        <span className="rounded-full bg-public-peach px-3 py-1 text-xs font-bold text-brand">
          12 active
        </span>
      </WindowBar>
      <div className="grid grid-cols-2 gap-3 bg-public-panel p-4 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map((stage, col) => {
          const here = col === step;
          return (
            <div key={stage} className="flex min-h-44 flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <span
                  className={cn(
                    "text-xs font-bold",
                    here ? "text-brand" : "text-navy-900/75",
                  )}
                >
                  {stage}
                </span>
                <span className="font-mono text-xs text-navy-900/50">
                  {ghosts[col] + (here ? 1 : 0)}
                </span>
              </div>
              <span
                className={cn(
                  "h-1 rounded-full transition-colors duration-300",
                  col <= step ? "bg-brand" : "bg-navy-900/10",
                )}
              />
              {here && (
                <div
                  key={step}
                  className={cn(
                    "rounded-md bg-white p-3 shadow-raised ring-2 ring-brand",
                    "motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:slide-in-from-left-4 motion-safe:duration-500",
                  )}
                >
                  <p className="text-xs font-bold text-navy-950">
                    Martinez residence
                  </p>
                  <p className="mt-1 text-xs text-navy-900/75">
                    Insurance · $18,420
                  </p>
                  <div className="mt-2 flex -space-x-1.5">
                    <span className="size-5 rounded-full bg-navy-950 ring-2 ring-white" />
                    <span className="size-5 rounded-full bg-brand ring-2 ring-white" />
                  </div>
                </div>
              )}
              {Array.from({ length: ghosts[col] }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-md bg-white p-3 ring-1 ring-navy-900/10"
                >
                  <span className="block h-2 w-3/4 rounded-full bg-navy-900/15" />
                  <span className="mt-2 block h-2 w-1/2 rounded-full bg-navy-900/10" />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </Mock>
  );
}

/* AI insurance scope ---------------------------------------------- */

const scopeRows = [
  { item: "Remove comp. shingles", rcv: "4,210", dep: "0", acv: "4,210" },
  { item: "Laminated shingles", rcv: "11,860", dep: "2,370", acv: "9,490" },
  { item: "Drip edge", rcv: "640", dep: "128", acv: "512" },
  {
    item: "Gutters, aluminum",
    rcv: "1,980",
    dep: "396",
    acv: "1,584",
    notDoing: true,
  },
];

export function InsuranceScopeMock() {
  // 0 scanning, 1 two rows, 2 four rows, 3 work-not-doing + draft ready
  const { ref, step } = useStepper(4, 1700);
  const visible = step === 0 ? 0 : step === 1 ? 2 : 4;

  return (
    <Mock
      innerRef={ref}
      label="A carrier estimate PDF being scanned, with line items extracted into RCV, depreciation and ACV columns, and a draft proposal ready."
      className="relative"
    >
      <div className="grid gap-4 sm:grid-cols-[9rem_minmax(0,1fr)]">
        {/* Source PDF */}
        <div className="relative hidden overflow-hidden rounded-lg bg-white p-4 shadow-raised ring-1 ring-navy-900/10 sm:block">
          <div className="flex items-center gap-2">
            <FileText className="size-4 text-brand" />
            <span className="truncate text-xs font-bold text-navy-950">
              Carrier scope.pdf
            </span>
          </div>
          <div className="mt-4 space-y-2">
            {[90, 70, 80, 55, 85, 60, 75, 50, 80, 65].map((w, i) => (
              <span
                key={i}
                className="block h-1.5 rounded-full bg-navy-900/10"
                style={{ width: `${w}%` }}
              />
            ))}
          </div>
          {step === 0 && (
            <span className="fx-scan absolute inset-x-0 h-8 border-b-2 border-brand bg-linear-to-b from-transparent to-brand/20" />
          )}
        </div>

        {/* Extracted table */}
        <div className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-raised">
          <WindowBar title="Insurance scope">
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold transition-colors duration-300",
                step === 3
                  ? "bg-public-success-panel text-public-success"
                  : "bg-public-peach text-brand",
              )}
            >
              <Sparkles className="size-3" />
              {step === 3 ? "Draft ready" : "Extracting"}
            </span>
          </WindowBar>
          <div className="grid grid-cols-[minmax(0,1fr)_repeat(3,4.25rem)] gap-x-2 border-b border-navy-900/10 bg-public-panel px-4 py-2 font-mono text-[11px] text-navy-900/60">
            <span>Line item</span>
            <span className="text-right">RCV</span>
            <span className="text-right">Dep.</span>
            <span className="text-right">ACV</span>
          </div>
          <ul className="min-h-52 divide-y divide-navy-900/10">
            {scopeRows.slice(0, visible).map((row, i) => {
              const off = row.notDoing && step === 3;
              return (
                <li
                  key={row.item}
                  className={cn(
                    "grid grid-cols-[minmax(0,1fr)_repeat(3,4.25rem)] items-center gap-x-2 px-4 py-3 text-xs",
                    enter,
                  )}
                  style={{ animationDelay: `${(i % 2) * 120}ms` }}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={cn(
                        "truncate font-semibold",
                        off ? "text-navy-900/45 line-through" : "text-navy-950",
                      )}
                    >
                      {row.item}
                    </span>
                    {off && (
                      <span
                        className={cn(
                          "shrink-0 rounded-sm bg-brand/10 px-1.5 py-0.5 text-[10px] font-bold text-brand",
                          enter,
                        )}
                      >
                        Not doing
                      </span>
                    )}
                  </span>
                  <span className="text-right font-mono text-navy-950">
                    ${row.rcv}
                  </span>
                  <span className="text-right font-mono text-navy-900/60">
                    {row.dep === "0" ? "$0" : `−$${row.dep}`}
                  </span>
                  <span
                    className={cn(
                      "text-right font-mono",
                      off ? "text-navy-900/45 line-through" : "text-navy-950",
                    )}
                  >
                    ${row.acv}
                  </span>
                </li>
              );
            })}
            {step === 0 &&
              [0, 1, 2].map((i) => (
                <li key={i} className="px-4 py-4">
                  <span className="block h-2 w-full animate-pulse rounded-full bg-navy-900/10" />
                </li>
              ))}
          </ul>
        </div>
      </div>
    </Mock>
  );
}

/* Good / better / best + e-sign ---------------------------------- */

const tiers = [
  { name: "Good", price: "$14,200", lines: 3 },
  { name: "Better", price: "$17,850", lines: 4 },
  { name: "Best", price: "$22,400", lines: 5 },
];

export function ProposalMock() {
  // 0 browsing, 1 Better picked, 2 signing, 3 accepted
  const { ref, step } = useStepper(4, 1800);

  return (
    <Mock
      innerRef={ref}
      label="A proposal with Good, Better and Best options. The homeowner picks Better, signs, and the proposal is accepted."
      className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-raised"
    >
      <WindowBar title="Proposal · Chen residence">
        <span
          className={cn(
            "rounded-full px-3 py-1 text-xs font-bold transition-colors duration-300",
            step === 3
              ? "bg-public-success-panel text-public-success"
              : "bg-public-panel text-navy-900/75",
          )}
        >
          {step === 3 ? "Accepted" : step === 0 ? "Sent" : "Viewed"}
        </span>
      </WindowBar>
      <div className="bg-public-panel p-4">
        <div className="grid grid-cols-3 gap-3">
          {tiers.map((tier, i) => {
            const picked = step >= 1 && i === 1;
            return (
              <div
                key={tier.name}
                className={cn(
                  "relative rounded-md bg-white p-3 ring-1 transition-all duration-300",
                  picked
                    ? "-translate-y-1 shadow-raised ring-2 ring-brand"
                    : "ring-navy-900/10",
                )}
              >
                {picked && (
                  <span
                    className={cn(
                      "absolute -top-2 right-2 grid size-5 place-items-center rounded-full bg-brand text-white",
                      enter,
                    )}
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
                <p className="text-xs font-bold text-navy-900/75">
                  {tier.name}
                </p>
                <p className="mt-1 text-sm font-extrabold text-navy-950 sm:text-base">
                  {tier.price}
                </p>
                <div className="mt-3 space-y-1.5">
                  {Array.from({ length: tier.lines }).map((_, l) => (
                    <span
                      key={l}
                      className="block h-1.5 rounded-full bg-navy-900/10"
                      style={{ width: `${90 - l * 12}%` }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Signature pad */}
        <div className="relative mt-4 h-24 rounded-md border border-dashed border-navy-900/20 bg-white">
          <span className="absolute top-2 left-3 flex items-center gap-1 text-[11px] font-semibold text-navy-900/50">
            <PenLine className="size-3" /> Homeowner signature
          </span>
          {step >= 2 && (
            <svg
              key={step === 2 ? "draw" : "done"}
              viewBox="0 0 220 60"
              className="absolute inset-x-6 bottom-2 h-14 text-navy-950"
            >
              <path
                className={step === 2 ? "fx-draw" : undefined}
                d="M6 42c10-22 18-30 22-24s-8 30-2 30 14-30 22-30-4 26 4 26 10-18 16-18 2 16 10 14 8-16 14-14 0 12 8 10 10-10 18-10 26 6 40 2 30-10 44-12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
              />
            </svg>
          )}
          {step === 3 && (
            <span
              className={cn(
                "absolute top-1/2 right-4 -translate-y-1/2 -rotate-6 rounded-md border-2 border-public-success px-3 py-1 text-xs font-extrabold tracking-[0.14em] text-public-success uppercase",
                "motion-safe:animate-in motion-safe:zoom-in-125 motion-safe:fade-in motion-safe:duration-300",
              )}
            >
              Signed
            </span>
          )}
        </div>
      </div>
    </Mock>
  );
}

/* Role trackers (photo overlays) ---------------------------------- */

export function StatusTrackMock({
  label,
  heading,
  sub,
  steps,
  value,
  interval = 1500,
}: {
  label: string;
  heading: string;
  sub: string;
  steps: string[];
  value?: string;
  interval?: number;
}) {
  const { ref, step } = useStepper(steps.length, interval);

  return (
    <Mock
      innerRef={ref}
      label={label}
      className="rounded-lg bg-white/95 p-4 shadow-raised ring-1 ring-navy-900/10 backdrop-blur"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-navy-950">{heading}</p>
          <p className="truncate text-xs text-navy-900/75">{sub}</p>
        </div>
        {value && (
          <span className="shrink-0 font-mono text-sm font-bold text-navy-950">
            {value}
          </span>
        )}
      </div>
      <ol
        className="mt-4 grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))`,
        }}
      >
        {steps.map((s, i) => (
          <li key={s} className="flex flex-col gap-1.5">
            <span
              className={cn(
                "h-1.5 rounded-full transition-colors duration-500",
                i <= step ? "bg-brand" : "bg-navy-900/10",
              )}
            />
            <span
              className={cn(
                "truncate text-[11px] font-semibold transition-colors duration-300",
                i === step ? "text-navy-950" : "text-navy-900/50",
              )}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
      <div
        key={step}
        className={cn(
          "mt-3 flex items-center gap-2 text-xs font-bold",
          enter,
          step === steps.length - 1 ? "text-public-success" : "text-brand",
        )}
      >
        {step === steps.length - 1 ? (
          <BadgeCheck className="size-4" />
        ) : (
          <span className="size-2 rounded-full bg-brand motion-safe:animate-pulse" />
        )}
        {steps[step]}
      </div>
    </Mock>
  );
}

/* Training: AI voice mock call ------------------------------------ */

const bars = [
  10, 22, 34, 18, 42, 26, 48, 24, 36, 14, 30, 46, 20, 34, 12, 28, 40, 18, 30,
  14,
];

export function MockCallMock() {
  const { ref, step } = useStepper(3, 2200);
  const score = [62, 78, 91][step];

  return (
    <Mock
      innerRef={ref}
      label="An AI voice mock call in progress with a live waveform and a rising score."
      className="rounded-lg bg-white/5 ring-1 ring-white/10"
    >
      <div className="flex min-h-48 flex-col p-5">
        <div className="flex items-center gap-3">
          <span className="relative grid size-10 place-items-center rounded-full bg-brand text-white">
            <span className="absolute inset-0 rounded-full bg-brand motion-safe:animate-ping opacity-40" />
            <Mic className="relative size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-white">
              Mock call · Storm lead
            </p>
            <p className="text-xs text-white/60">AI homeowner · 02:14</p>
          </div>
          <div className="relative grid size-12 place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="rgb(255 255 255 / 15%)"
                strokeWidth="3"
              />
              <circle
                cx="18"
                cy="18"
                r="15.5"
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={`${score} 100`}
                className="transition-[stroke-dasharray] duration-700"
              />
            </svg>
            <span className="font-mono text-xs font-bold text-white">
              {score}
            </span>
          </div>
        </div>
        <div className="mt-auto flex h-16 items-center justify-between pt-5">
          {bars.map((h, i) => (
            <span
              key={i}
              className="fx-wave w-1.5 shrink-0 rounded-full bg-brand/80"
              style={{ height: `${h}px`, animationDelay: `${(i % 7) * 110}ms` }}
            />
          ))}
        </div>
      </div>
    </Mock>
  );
}

/* CRM assistant chat ---------------------------------------------- */

export function AssistantMock() {
  // 0 user asks, 1 typing, 2 answer + action
  const { ref, step } = useStepper(3, 1600);

  return (
    <Mock
      innerRef={ref}
      label="The CRM assistant chat. A user asks to book an inspection and the assistant adds it to the calendar."
      className="flex min-h-48 flex-col justify-end gap-3 rounded-lg bg-white/5 p-5 ring-1 ring-white/10"
    >
      <div className="ml-auto max-w-[85%] rounded-md rounded-br-sm bg-brand px-3 py-2 text-xs font-semibold text-white">
        Book the Martinez inspection for Thursday 9am
      </div>
      <div className="flex items-end gap-2">
        <Image
          src="/copilot-avatar.png"
          alt=""
          width={28}
          height={28}
          className="size-7 shrink-0 rounded-full"
        />
        {step === 1 ? (
          <div className="flex gap-1 rounded-md rounded-bl-sm bg-white px-3 py-3">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="size-1.5 rounded-full bg-navy-900/40 motion-safe:animate-bounce"
                style={{ animationDelay: `${d * 120}ms` }}
              />
            ))}
          </div>
        ) : step === 2 ? (
          <div
            className={cn(
              "max-w-[85%] rounded-md rounded-bl-sm bg-white p-3",
              enter,
            )}
          >
            <p className="text-xs text-navy-950">
              Done. Added to the calendar and assigned to Alex.
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-public-success-panel px-2 py-1 text-[11px] font-bold text-public-success">
              <Check className="size-3" strokeWidth={3} /> Inspection · Thu 9:00
              AM
            </span>
          </div>
        ) : (
          <span className="h-7" />
        )}
      </div>
    </Mock>
  );
}

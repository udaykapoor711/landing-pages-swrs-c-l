"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { useStepper } from "@/components/features/use-stepper";

/* Segmented tabs shared by the interactive cards ------------------- */

function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  tone = "light",
  idPrefix,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  tone?: "light" | "dark";
  idPrefix: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn(
        "inline-flex w-fit gap-1 rounded-full p-1",
        tone === "dark"
          ? "bg-white/10"
          : "bg-public-panel ring-1 ring-navy-900/10",
      )}
    >
      {options.map((option) => {
        const selected = option === value;
        return (
          <button
            key={option}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${option}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            onClick={() => onChange(option)}
            className={cn(
              "min-h-11 rounded-full px-4 text-sm font-semibold transition-colors duration-200",
              "focus-visible:outline-2 focus-visible:outline-offset-2",
              tone === "dark"
                ? selected
                  ? "bg-white text-navy-950 focus-visible:outline-white"
                  : "text-white/75 hover:text-white focus-visible:outline-white"
                : selected
                  ? "bg-white text-navy-950 shadow-resting focus-visible:outline-navy-950"
                  : "text-navy-900/75 hover:text-navy-950 focus-visible:outline-navy-950",
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

const fadeIn =
  "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200 motion-safe:ease-out";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-navy-900/10 py-3 last:border-b-0">
      <span className="text-xs text-navy-900/75">{label}</span>
      <span className="truncate text-sm font-semibold text-navy-950">
        {value}
      </span>
    </div>
  );
}

/* 01 Leads & jobs ------------------------------------------------- */

const leadTypes = ["Residential", "Commercial"] as const;
type LeadType = (typeof leadTypes)[number];

const leadSamples: Record<LeadType, { label: string; value: string }[]> = {
  Residential: [
    { label: "Property", value: "Single-family home" },
    { label: "Job type", value: "Full replacement" },
    { label: "Source", value: "Door knock" },
  ],
  Commercial: [
    { label: "Property", value: "Retail plaza" },
    { label: "Job type", value: "Flat roof restoration" },
    { label: "Source", value: "Referral" },
  ],
};

export function LeadsVisual() {
  const [type, setType] = useState<LeadType>("Residential");
  const id = useId();

  return (
    <div className="grid gap-4">
      <Segmented
        label="Lead type"
        options={leadTypes}
        value={type}
        onChange={setType}
        tone="dark"
        idPrefix={id}
      />
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${type}`}
        className="rounded-md bg-white px-4 py-1 shadow-raised"
      >
        <div key={type} className={fadeIn}>
          {leadSamples[type].map((field) => (
            <Field key={field.label} {...field} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 02 Projects ---------------------------------------------------- */

const projectTypes = ["Retail", "Insurance"] as const;
type ProjectType = (typeof projectTypes)[number];
const insuranceViews = ["Claim", "Adjustment"] as const;
type InsuranceView = (typeof insuranceViews)[number];

const retailRows = [
  {
    title: "Roof replacement",
    detail: "Proposal sent",
    status: "Viewed",
    tone: "brand",
  },
  {
    title: "Gutter install",
    detail: "Contract signed",
    status: "Scheduled",
    tone: "neutral",
  },
  {
    title: "Leak repair",
    detail: "Final invoice",
    status: "Paid",
    tone: "success",
  },
] as const;

const claimFields = [
  { label: "Carrier", value: "Homeowner's insurer" },
  { label: "Claim type", value: "Hail & wind" },
  { label: "Deductible", value: "Collected" },
];

const adjustmentRows = [
  {
    title: "Adjuster meeting",
    detail: "On site with the rep",
    status: "Done",
    tone: "success",
  },
  {
    title: "Carrier scope",
    detail: "Uploaded and parsed",
    status: "Received",
    tone: "success",
  },
  {
    title: "Supplement",
    detail: "Ridge vent and drip edge",
    status: "Sent",
    tone: "brand",
  },
] as const;

const toneClass = {
  success: "bg-public-success-panel text-public-success",
  brand: "bg-brand/10 text-brand-ink",
  neutral: "bg-public-panel text-navy-900",
} as const;

function StatusRow({
  title,
  detail,
  status,
  tone,
}: {
  title: string;
  detail: string;
  status: string;
  tone: keyof typeof toneClass;
}) {
  return (
    <li className="flex items-center gap-3 border-b border-navy-900/10 py-3 last:border-b-0">
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-navy-950">
          {title}
        </span>
        <span className="block truncate text-xs text-navy-900/75">
          {detail}
        </span>
      </span>
      <span
        className={cn(
          "shrink-0 rounded-full px-2 py-1 text-xs font-bold",
          toneClass[tone],
        )}
      >
        {status}
      </span>
    </li>
  );
}

export function ProjectsVisual() {
  const [type, setType] = useState<ProjectType>("Insurance");
  const [view, setView] = useState<InsuranceView>("Claim");
  const id = useId();
  const subId = useId();

  return (
    <div className="grid gap-4">
      <Segmented
        label="Project type"
        options={projectTypes}
        value={type}
        onChange={setType}
        idPrefix={id}
      />
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${type}`}
        className="rounded-md bg-white px-4 py-3 shadow-resting ring-1 ring-navy-900/10"
      >
        {type === "Retail" ? (
          <ul key="retail" className={fadeIn}>
            {retailRows.map((row) => (
              <StatusRow key={row.title} {...row} />
            ))}
          </ul>
        ) : (
          <div key="insurance" className={cn("grid gap-3", fadeIn)}>
            <Segmented
              label="Insurance view"
              options={insuranceViews}
              value={view}
              onChange={setView}
              idPrefix={subId}
            />
            <div
              id={`${subId}-panel`}
              role="tabpanel"
              aria-labelledby={`${subId}-tab-${view}`}
            >
              {view === "Claim" ? (
                <div key="claim" className={fadeIn}>
                  {claimFields.map((field) => (
                    <Field key={field.label} {...field} />
                  ))}
                </div>
              ) : (
                <ul key="adjustment" className={fadeIn}>
                  {adjustmentRows.map((row) => (
                    <StatusRow key={row.title} {...row} />
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* 03 Work Sequence ------------------------------------------------ */

const stages = ["Lead", "Proposal", "Signed", "In progress", "Paid"];

export function SequenceVisual() {
  const { ref, step } = useStepper(stages.length, 1400);

  return (
    <div
      ref={ref}
      role="img"
      aria-label="A project card moving through the pipeline stages from Lead to Paid."
      className="h-full"
    >
      <div aria-hidden="true" className="grid h-full grid-cols-5 gap-2">
        {stages.map((stage, col) => (
          <div
            key={stage}
            className="flex h-full min-h-32 flex-col gap-2 rounded-md bg-public-panel p-2"
          >
            <span
              className={cn(
                "truncate text-xs font-bold transition-colors duration-200",
                col === step ? "text-brand-ink" : "text-navy-900/75",
              )}
            >
              {stage}
            </span>
            <span
              className={cn(
                "h-1 rounded-full transition-colors duration-300",
                col <= step ? "bg-brand" : "bg-navy-900/10",
              )}
            />
            {col === step && (
              <span
                key={step}
                className="rounded-sm bg-white p-2 shadow-resting ring-2 ring-brand motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-left-2 motion-safe:duration-300"
              >
                <span className="block h-1.5 w-4/5 rounded-full bg-navy-950/70" />
                <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-navy-900/20" />
              </span>
            )}
            {col !== step && (
              <span className="rounded-sm bg-white p-2 ring-1 ring-navy-900/10">
                <span className="block h-1.5 w-3/4 rounded-full bg-navy-900/15" />
                <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-navy-900/10" />
              </span>
            )}
            {[0, 1].slice(0, 2 - (col % 2)).map((n) => (
              <span key={n} className="rounded-sm bg-white/70 p-2 ring-1 ring-navy-900/5">
                <span className="block h-1.5 w-2/3 rounded-full bg-navy-900/10" />
                <span className="mt-1.5 block h-1.5 w-2/5 rounded-full bg-navy-900/5" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Proposals: instant draft from the insurance scope --------------- */

const scopeLines = [
  { item: "Tear off, comp. shingles", rcv: "$4,210" },
  { item: "Laminated shingles", rcv: "$11,860" },
  { item: "Drip edge", rcv: "$640" },
  { item: "Ridge vent", rcv: "$520" },
];

export function AiProposalVisual() {
  // 0 reading the PDF, 1–2 lines appear, 3 draft ready
  const { ref, step } = useStepper(4, 1400);
  const shown = step === 0 ? 0 : step === 1 ? 2 : 4;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="An insurance carrier scope PDF turned into a draft proposal, line by line."
    >
      <div aria-hidden="true" className="rounded-md bg-public-panel p-4">
        <div className="flex items-center gap-3">
          <span className="shrink-0 rounded-sm bg-white px-2 py-1 font-mono text-xs whitespace-nowrap text-navy-950 ring-1 ring-navy-900/10">
            scope.pdf
          </span>
          <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-navy-900/10">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-brand transition-[width] duration-400 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </span>
          <span
            className={cn(
              "shrink-0 rounded-full px-2 py-1 text-xs font-bold whitespace-nowrap transition-colors duration-200",
              step === 3
                ? "bg-public-success-panel text-public-success"
                : "bg-brand/10 text-brand-ink",
            )}
          >
            {step === 3 ? "Draft ready" : "Reading scope"}
          </span>
        </div>
        <ul className="mt-4 min-h-44 rounded-md bg-white px-3 ring-1 ring-navy-900/10">
          {scopeLines.slice(0, shown).map((line, i) => (
            <li
              key={line.item}
              className={cn(
                "flex items-center justify-between border-b border-navy-900/10 py-3 text-sm last:border-b-0",
                "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-300 [animation-fill-mode:both]",
              )}
              style={{ animationDelay: `${(i % 2) * 120}ms` }}
            >
              <span className="truncate text-navy-950">{line.item}</span>
              <span className="font-mono text-xs text-navy-950">
                {line.rcv}
              </span>
            </li>
          ))}
          {shown === 0 &&
            [0, 1, 2].map((i) => (
              <li
                key={i}
                className="border-b border-navy-900/10 py-4 last:border-b-0"
              >
                <span className="block h-2 animate-pulse rounded-full bg-navy-900/10" />
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

/* Notifications on every step ------------------------------------- */

const alerts = [
  { title: "New lead assigned to you", when: "Lead" },
  { title: "Inspection booked for Thursday", when: "Inspection" },
  { title: "Homeowner viewed the proposal", when: "Proposal" },
  { title: "Proposal signed", when: "Signed" },
  { title: "Materials ordered", when: "Purchase order" },
  { title: "Subcontractor marked the job complete", when: "Job" },
  { title: "Final invoice paid", when: "Invoice" },
];

export function NotificationsVisual() {
  const { ref, step } = useStepper(alerts.length, 1600);
  // Newest first; keep the three most recent on screen.
  const visible = [0, 1, 2]
    .map((offset) => (step - offset + alerts.length) % alerts.length)
    .map((i) => ({ ...alerts[i], i }));

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Notifications arriving at each step: lead assigned, inspection booked, proposal viewed and signed, materials ordered, job complete, invoice paid."
    >
      <ul aria-hidden="true" className="space-y-2">
        {visible.map((alert, pos) => (
          <li
            key={`${alert.i}-${step}`}
            className={cn(
              "flex items-center gap-3 rounded-md bg-white px-3 py-3 ring-1 ring-navy-900/10",
              pos === 0
                ? "shadow-resting motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-300"
                : "opacity-60",
            )}
          >
            <span
              className={cn(
                "size-2 shrink-0 rounded-full",
                pos === 0 ? "bg-brand" : "bg-navy-900/25",
              )}
            />
            <span className="min-w-0 flex-1 truncate text-sm text-navy-950">
              {alert.title}
            </span>
            <span className="shrink-0 text-xs text-navy-900/75">
              {alert.when}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

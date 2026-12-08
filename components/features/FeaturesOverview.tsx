import Image from "next/image";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import { SectionHeading } from "@/components/features/FeatureRow";
import {
  AiProposalVisual,
  LeadsVisual,
  NotificationsVisual,
  ProjectsVisual,
  SequenceVisual,
} from "@/components/features/overview-visuals";

/* Card ------------------------------------------------------------ */

export type CardProps = {
  title: string;
  body: string;
  tags: string[];
  visual: ReactNode;
  /** Column span from lg up, on a 12-column grid. */
  span: "4" | "5" | "7" | "12";
  tone?: "light" | "dark" | "brand";
  /** Wide cards sit copy beside the visual from lg up. */
  row?: boolean;
  /** Optional job-site photo; the visual floats over it on a white panel. */
  photo?: { src: string; alt: string; position?: string };
  /** The visual brings its own white panel, so the stage shows it unframed. */
  bare?: boolean;
};

const spanClass = {
  "4": "lg:col-span-4",
  "5": "lg:col-span-5",
  "7": "lg:col-span-7",
  "12": "md:col-span-2 lg:col-span-12",
};

function Card({
  title,
  body,
  tags,
  visual,
  span,
  tone = "light",
  row,
  photo,
  bare,
}: CardProps) {
  const dark = tone === "dark";
  const brand = tone === "brand";
  return (
    <li
      className={cn(
        "group flex flex-col gap-6 overflow-hidden rounded-lg p-6 ring-1 transition-shadow duration-200 sm:p-8",
        dark
          ? "bg-navy-950 ring-navy-950"
          : brand
            ? "bg-brand shadow-resting ring-brand hover:shadow-raised"
            : "bg-white shadow-resting ring-navy-900/10 hover:shadow-raised",
        row && "lg:grid lg:grid-cols-2 lg:items-stretch",
        spanClass[span],
      )}
    >
      <div>
        <h3
          className={cn(
            "text-2xl font-extrabold tracking-[-0.02em]",
            dark ? "text-white" : "text-navy-950",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 max-w-sm text-sm leading-relaxed",
            dark ? "text-white/75" : brand ? "text-navy-950" : "text-navy-900/75",
          )}
        >
          {body}
        </p>
        {tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  dark
                    ? "bg-white/10 text-white"
                    : brand
                      ? "bg-white/25 text-navy-950"
                      : "bg-public-panel text-navy-950",
                )}
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
      {photo ? (
        <div
          className={cn(
            "relative isolate mt-auto flex min-h-64 flex-1 flex-col justify-end overflow-hidden rounded-md bg-navy-950 p-4 pt-24 sm:p-5 sm:pt-28",
            row && "lg:mt-0 lg:h-full",
          )}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1440px) 680px, (min-width: 1024px) 50vw, 100vw"
            className={cn(
              "-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105",
              photo.position ?? "object-center",
            )}
          />
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/60 via-navy-950/10 to-transparent"
          />
          <div className="rounded-md bg-white p-3 shadow-raised">{visual}</div>
        </div>
      ) : (
        <div
          className={cn(
            "flex flex-1 flex-col justify-center rounded-md p-4 ring-1 sm:p-5",
            "bg-[radial-gradient(circle,var(--dot)_1px,transparent_1px)] bg-size-[16px_16px]",
            dark
              ? "bg-white/5 ring-white/10 [--dot:rgb(255_255_255/12%)]"
              : brand
                ? "bg-white/10 ring-white/25 [--dot:rgb(255_255_255/30%)]"
                : "bg-public-panel/50 ring-navy-900/5 [--dot:rgb(0_35_90/10%)]",
            row && "lg:h-full",
          )}
        >
          {dark || bare ? (
            visual
          ) : (
            <div className="rounded-md bg-white p-3 shadow-raised transition-transform duration-300 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none">
              {visual}
            </div>
          )}
        </div>
      )}
    </li>
  );
}

/* Static visuals -------------------------------------------------- */

/** Decorative mockup: one label for assistive tech, contents hidden. */
function Mock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label}>
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

function CalendarVisual() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const events = [
    {
      day: 0,
      top: 8,
      height: 28,
      label: "Inspection",
      tone: "bg-brand/10 text-brand ring-brand/30",
    },
    {
      day: 1,
      top: 48,
      height: 32,
      label: "Adjuster",
      tone: "bg-public-panel text-navy-950 ring-navy-900/15",
    },
    {
      day: 2,
      top: 16,
      height: 56,
      label: "Tear-off",
      tone: "bg-navy-950 text-white ring-navy-950",
    },
    {
      day: 3,
      top: 16,
      height: 56,
      label: "Install",
      tone: "bg-navy-950 text-white ring-navy-950",
    },
    {
      day: 4,
      top: 56,
      height: 28,
      label: "Task",
      tone: "bg-public-success-panel text-public-success ring-public-success/30",
    },
  ];
  return (
    <Mock label="A work week calendar with an inspection, an adjuster meeting, a two-day install and a task.">
      <div className="grid grid-cols-5 gap-2">
        {days.map((day, i) => (
          <div key={day}>
            <p className="text-center text-xs font-semibold text-navy-900/75">
              {day}
            </p>
            <div className="relative mt-2 h-24 rounded-md bg-public-panel">
              {events
                .filter((e) => e.day === i)
                .map((e) => (
                  <span
                    key={e.label}
                    className={cn(
                      "absolute inset-x-1 truncate rounded-sm px-1 py-1 text-[10px] font-bold ring-1",
                      e.tone,
                    )}
                    style={{ top: `${e.top}%`, height: `${e.height}%` }}
                  >
                    {e.label}
                  </span>
                ))}
            </div>
          </div>
        ))}
      </div>
    </Mock>
  );
}

function ChecklistVisual() {
  const items = [
    { label: "Purchase order", done: true },
    { label: "Work order", done: true },
    { label: "Change order signed", done: true },
    { label: "Completion certificate", done: false },
  ];
  return (
    <Mock label="A job checklist with purchase order, work order and change order done, and the completion certificate pending.">
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-3 rounded-md bg-public-panel px-3 py-2 text-sm text-navy-950"
          >
            <span
              className={cn(
                "grid size-5 place-items-center rounded-full",
                item.done ? "bg-brand text-white" : "ring-1 ring-navy-900/25",
              )}
            >
              {item.done && <Check className="size-3" strokeWidth={3} />}
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </Mock>
  );
}

function FinanceVisual() {
  const rows = [
    {
      label: "Final invoice",
      status: "Paid",
      tone: "bg-public-success-panel text-public-success",
    },
    { label: "Supplier bill", status: "Due", tone: "bg-brand/10 text-brand" },
    {
      label: "Commission",
      status: "Approved",
      tone: "bg-public-panel text-navy-950",
    },
  ];
  return (
    <Mock label="Finance rows: a paid invoice, a supplier bill due, and an approved commission.">
      <ul className="space-y-2">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-center justify-between rounded-md bg-public-panel px-3 py-2 text-sm text-navy-950"
          >
            {row.label}
            <span
              className={cn(
                "rounded-full px-2 py-1 text-xs font-bold",
                row.tone,
              )}
            >
              {row.status}
            </span>
          </li>
        ))}
      </ul>
    </Mock>
  );
}

function TeamVisual() {
  const steps = ["Add members", "Create teams", "Set commission"];
  const teams = [
    {
      name: "Sales",
      members: ["JR", "AM", "KL"],
      rule: "% of sale",
    },
    { name: "Production", members: ["DV", "MO", "PS"], rule: "Fixed" },
    { name: "Office", members: ["LC", "RB"], rule: "None" },
  ];
  return (
    <Mock label="Team setup in three steps: add members, create teams, set a commission rule for each team.">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold text-navy-950">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded-full bg-brand font-mono text-[10px] text-white">
              {i + 1}
            </span>
            {step}
            {i < steps.length - 1 && (
              <span className="h-px w-4 bg-navy-900/20" />
            )}
          </li>
        ))}
      </ol>
      <ul className="mt-4 space-y-2">
        {teams.map((team) => (
          <li
            key={team.name}
            className="flex items-center gap-3 rounded-md bg-public-panel px-3 py-2"
          >
            <span className="w-20 shrink-0 text-sm font-semibold text-navy-950">
              {team.name}
            </span>
            <span className="flex -space-x-1">
              {team.members.map((m) => (
                <span
                  key={m}
                  className="grid size-8 place-items-center rounded-full bg-navy-950 text-[10px] font-bold text-white ring-2 ring-public-panel"
                >
                  {m}
                </span>
              ))}
            </span>
            <span className="ml-auto shrink-0 rounded-full bg-white px-2 py-1 text-xs font-bold whitespace-nowrap text-navy-950 ring-1 ring-navy-900/10">
              {team.rule}
            </span>
          </li>
        ))}
      </ul>
    </Mock>
  );
}

function ReportsVisual() {
  return (
    <Mock label="A bar chart of monthly project performance.">
      <div className="flex h-28 items-end gap-2 rounded-md bg-public-panel p-3">
        {[40, 62, 48, 78, 58, 92, 70].map((h, i) => (
          <span
            key={i}
            className="fx-grow w-full origin-bottom rounded-t-sm bg-brand/70 last:bg-brand"
            style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
    </Mock>
  );
}

function TrainingVisual() {
  return (
    <Mock label="A course at four of six lessons, and an AI mock call scored 91.">
      <div className="space-y-2">
        <div className="rounded-md bg-public-panel px-3 py-3">
          <div className="flex items-center justify-between text-sm text-navy-950">
            Insurance basics
            <span className="text-xs text-navy-900/75">4 of 6</span>
          </div>
          <span className="mt-2 block h-1.5 rounded-full bg-navy-900/10">
            <span className="block h-full w-2/3 rounded-full bg-brand" />
          </span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-public-panel px-3 py-3 text-sm text-navy-950">
          AI mock call
          <span className="rounded-full bg-public-success-panel px-2 py-1 text-xs font-bold text-public-success">
            Score 91
          </span>
        </div>
      </div>
    </Mock>
  );
}

function AssistantVisual() {
  return (
    <Mock label="A chat where the assistant books an inspection on the calendar.">
      <div className="space-y-3 rounded-md bg-public-panel p-4">
        <p className="ml-auto w-fit max-w-[85%] rounded-md rounded-br-sm bg-navy-950 px-3 py-2 text-sm text-white">
          Book an inspection for the Oak Street lead on Thursday
        </p>
        <div className="flex items-end gap-2">
          <Image
            src="/copilot-avatar.png"
            alt=""
            width={28}
            height={28}
            className="size-7 shrink-0 rounded-full"
          />
          <div className="max-w-[85%] rounded-md rounded-bl-sm bg-white p-3 ring-1 ring-navy-900/10">
            <p className="text-sm text-navy-950">
              Done. It&apos;s on the calendar and assigned to the rep.
            </p>
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-public-success-panel px-2 py-1 text-xs font-bold text-public-success">
              <Check className="size-3" strokeWidth={3} /> Inspection booked
            </span>
          </div>
        </div>
      </div>
    </Mock>
  );
}

function SettingsVisual() {
  const items = [
    { label: "Workflow stages", on: true },
    { label: "Proposal templates", on: true },
    { label: "Commission rules", on: true },
    { label: "Suppliers & materials", on: false },
  ];
  return (
    <Mock label="Company settings for workflows, templates, commission rules, and suppliers and materials.">
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center justify-between rounded-md bg-public-panel px-3 py-2 text-sm text-navy-950"
          >
            {item.label}
            <span
              className={cn(
                "flex h-5 w-9 items-center rounded-full p-0.5",
                item.on ? "justify-end bg-brand" : "bg-navy-900/20",
              )}
            >
              <span className="size-4 rounded-full bg-white" />
            </span>
          </li>
        ))}
      </ul>
    </Mock>
  );
}

/* Section --------------------------------------------------------- */

export const cards: CardProps[] = [
  {
    title: "Leads",
    body: "Capture every lead and turn it into a job, whatever the property.",
    tags: [],
    visual: <LeadsVisual />,
    span: "5",
    tone: "dark",
  },
  {
    title: "Projects",
    body: "Retail and insurance work kept apart, with the claim and every adjustment tracked on the job.",
    tags: [],
    visual: <ProjectsVisual />,
    bare: true,
    span: "7",
    row: true,
  },
  {
    title: "Instant proposals",
    body: "Upload the carrier's insurance scope. AI turns it into a draft proposal you review and send.",
    tags: [
      "Insurance scope",
      "RCV & ACV",
      "Good · better · best",
      "E-signature",
    ],
    visual: <AiProposalVisual />,
    span: "7",
    row: true,
    photo: {
      src: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
      alt: "Two roofers in high-visibility shirts working on a shingle roof.",
      position: "object-[50%_75%]",
    },
  },
  {
    title: "Work Sequence",
    body: "Every project on one board, in the stages your company uses.",
    tags: ["Pipeline board", "Custom stages"],
    visual: <SequenceVisual />,
    tone: "brand",
    span: "5",
  },
  {
    title: "Calendar",
    body: "Appointments, jobs, tasks and inspections in one view.",
    tags: ["Appointments", "Jobs", "Inspections"],
    visual: <CalendarVisual />,
    span: "4",
    photo: {
      src: "/brand/pexels-rstephens-33404248.jpg",
      alt: "A roofer nailing new shingles in place with a nail gun.",
      position: "object-center",
    },
  },
  {
    title: "Job operations",
    body: "Orders, changes and sign-off for every job.",
    tags: ["Purchase orders", "Work orders", "Change orders"],
    visual: <ChecklistVisual />,
    span: "4",
    photo: {
      src: "/brand/pexels-jim-mclain-195344095-11467876.jpg",
      alt: "Workers laying clay tiles across a large roof.",
      position: "object-center",
    },
  },
  {
    title: "Finance",
    body: "Invoices, supplier bills and commissions.",
    tags: ["Invoices", "Vendor bills", "Commissions"],
    visual: <FinanceVisual />,
    span: "4",
  },
  {
    title: "Team management",
    body: "Add members, group them into teams, and set how each team earns commission.",
    tags: ["Members", "Teams", "Roles", "Commission rules"],
    visual: <TeamVisual />,
    span: "7",
    tone: "dark",
    row: true,
    photo: {
      src: "/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg",
      alt: "A contractor in work gloves fastening boards with a power drill.",
      position: "object-center",
    },
  },
  {
    title: "Notifications",
    body: "Follow up on everything. The right people hear about each step as it happens.",
    tags: ["Every stage", "Assignments", "Signatures", "Payments"],
    visual: <NotificationsVisual />,
    span: "5",
    photo: {
      src: "/brand/pexels-ennis-zhu-511510942-16209099.jpg",
      alt: "A roofer in a hard hat and safety harness working on a tiled roof.",
      position: "object-[50%_35%]",
    },
  },
  {
    title: "Analytics",
    body: "How each project and each person is performing.",
    tags: ["Projects", "Employees"],
    visual: <ReportsVisual />,
    span: "4",
  },
  {
    title: "Training",
    body: "Courses, assessments and AI voice mock calls.",
    tags: ["Courses", "Assessments", "Mock calls"],
    visual: <TrainingVisual />,
    span: "4",
    photo: {
      src: "/brand/pexels-guvo59-31762405.jpg",
      alt: "A roofer working from a lift on the roof of a red brick building.",
      position: "object-[60%_center]",
    },
  },
  {
    title: "Company management",
    body: "Set up the company once: workflows, templates and rules.",
    tags: ["Templates", "Workflows", "Billing"],
    visual: <SettingsVisual />,
    span: "4",
  },
  {
    title: "AI CRM Assistant",
    body: "Ask in text or by voice. It reads the page you're on and can take action.",
    tags: ["Voice input", "Attachments", "Actions"],
    visual: <AssistantVisual />,
    span: "12",
    tone: "brand",
    row: true,
    photo: {
      src: "/brand/crew-brick-house-roof.jpg",
      alt: "A roofing crew working on the roof of a brick house.",
      position: "object-[40%_center]",
    },
  },
];

export default function FeaturesOverview() {
  return (
    <section
      id="features"
      aria-labelledby="features-overview-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand/5 px-4 pt-12 pb-16 sm:pt-16 sm:pb-24 md:px-6"
    >
      <DotGridBackground />
      <div className="mx-auto w-full max-w-[1440px]">
        <SectionHeading
          id="features-overview-heading"
          lede="From first lead to final payment, each stage of the job has a dedicated tool, all in one workspace."
        >
          Every tool your roofing business{" "}
          <span className="text-brand">runs on.</span>
        </SectionHeading>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {cards.map((card) => (
            <Card key={card.title} {...card} />
          ))}
        </ul>
      </div>
    </section>
  );
}

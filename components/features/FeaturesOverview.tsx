import Image from "next/image";
import type { ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AiProposalVisual,
  LeadsVisual,
  NotificationsVisual,
  ProjectsVisual,
  SequenceVisual,
} from "@/components/features/overview-visuals";

/* Card ------------------------------------------------------------ */

export type GroupKey = "win" | "run" | "paid" | "company";

export type CardProps = {
  group: GroupKey;
  title: string;
  body: string;
  tags: string[];
  visual: ReactNode;
  /** Column span from lg up, on a 12-column grid. */
  span: "4" | "5" | "6" | "7" | "12";
  tone?: "light" | "dark";
  /** Optional job-site photo; the visual sits on a white card over it. */
  photo?: { src: string; alt: string; position?: string };
  /**
   * How the visual sits on its stage.
   * panel: on a white app screen that runs off the bottom edge (default).
   * bare: the visual brings its own panels.
   */
  frame?: "panel" | "bare";
  /** Stage height; every card in a row shares the default so rows line up. */
  stage?: string;
};

const spanClass = {
  "4": "lg:col-span-4",
  "5": "lg:col-span-5",
  "6": "lg:col-span-6",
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
  photo,
  frame = "panel",
  stage = "h-72",
}: CardProps) {
  const dark = tone === "dark";
  const stageBase = cn("relative mt-auto overflow-hidden rounded-xl", stage);

  return (
    <li
      className={cn(
        "group flex flex-col gap-6 overflow-hidden rounded-[var(--round-xl)] p-6 ring-1 transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8",
        dark
          ? "bg-navy-950 ring-navy-950 hover:shadow-raised"
          : "bg-white ring-[var(--color-border)] hover:shadow-raised",
        spanClass[span],
      )}
    >
      <div>
        <h3
          className={cn(
            "text-xl font-extrabold tracking-[-0.02em]",
            dark ? "text-white" : "text-navy-950",
          )}
        >
          {title}
        </h3>
        <p
          className={cn(
            "mt-2 max-w-md text-sm leading-relaxed",
            dark ? "text-white/75" : "text-navy-900/75",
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
                  "rounded-md px-2.5 py-1 text-xs font-semibold",
                  dark
                    ? "bg-white/10 text-white"
                    : "bg-[var(--color-surface)] text-navy-900/80 ring-1 ring-[var(--color-border)]",
                )}
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {photo ? (
        <div className={cn(stageBase, "isolate flex flex-col justify-end bg-navy-950 p-4 sm:p-5")}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1440px) 680px, (min-width: 1024px) 50vw, 100vw"
            className={cn(
              "-z-20 object-cover",
              photo.position ?? "object-center",
            )}
          />
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/60 via-navy-950/10 to-transparent"
          />
          <div className="rounded-lg bg-white p-3 shadow-raised">{visual}</div>
        </div>
      ) : frame === "bare" ? (
        <div
          className={cn(
            stageBase,
            "p-4 ring-1 sm:p-5",
            dark ? "bg-white/5 ring-white/10" : "bg-[var(--color-surface)] ring-[var(--color-border)]",
          )}
        >
          {visual}
          {!dark && (
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-[var(--color-surface)] to-transparent"
            />
          )}
        </div>
      ) : (
        <div className={cn(stageBase, "bg-[var(--color-surface)] ring-1 ring-[var(--color-border)]")}>
          {/* An app screen that continues past the bottom edge, so the stage is always full. */}
          <div className="absolute inset-x-4 top-4 bottom-0 overflow-hidden rounded-t-lg bg-white p-4 shadow-raised transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none sm:inset-x-5 sm:top-5">
            {visual}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-linear-to-t from-white to-transparent"
            />
          </div>
        </div>
      )}
    </li>
  );
}

/* Static visuals -------------------------------------------------- */

/** Decorative mockup: one label for assistive tech, contents hidden. */
function Mock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="h-full">
      <div aria-hidden="true" className="flex h-full flex-col">
        {children}
      </div>
    </div>
  );
}

/** Title row at the top of a mock app screen. */
function PanelHead({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3 border-b border-navy-900/10 pb-3">
      <span className="truncate text-sm font-bold text-navy-950">{title}</span>
      <span className="shrink-0 text-xs text-navy-900/60">{meta}</span>
    </div>
  );
}

/* Calendar: month view ---------------------------------------------- */

type CalStatus = "scheduled" | "completed" | "cancelled";

const calStatus: Record<CalStatus, { label: string; chip: string; event: string }> = {
  scheduled: {
    label: "Scheduled",
    chip: "text-brand-ink ring-brand/40",
    event: "border-brand bg-brand/8",
  },
  completed: {
    label: "Completed",
    chip: "text-public-success ring-public-success/40",
    event: "border-public-success bg-public-success-panel",
  },
  cancelled: {
    label: "Cancelled",
    chip: "text-red-600 ring-red-600/30",
    event: "border-red-500 bg-red-50 [&>span:last-child]:line-through",
  },
};

/** November 2026 starts on a Sunday. */
const calEvents: Record<number, { time: string; title: string; status: CalStatus }[]> = {
  2: [{ time: "8:30 AM", title: "Hail inspection · Reyes", status: "completed" }],
  3: [
    { time: "10:00 AM", title: "Adjuster meeting", status: "completed" },
    { time: "2:00 PM", title: "Estimate walkthrough", status: "completed" },
  ],
  5: [{ time: "7:00 AM", title: "Tear-off · Miller", status: "completed" }],
  6: [{ time: "7:00 AM", title: "Install · Miller", status: "completed" }],
  9: [{ time: "9:00 AM", title: "Gutter repair", status: "cancelled" }],
  10: [
    { time: "8:00 AM", title: "Roof inspection · Patel", status: "completed" },
    { time: "1:30 PM", title: "Contract signing", status: "completed" },
  ],
  12: [{ time: "11:00 AM", title: "Supplement review", status: "scheduled" }],
  13: [{ time: "7:30 AM", title: "Material drop-off", status: "scheduled" }],
  16: [
    { time: "7:00 AM", title: "Tear-off · Patel", status: "scheduled" },
    { time: "3:00 PM", title: "Final walkthrough", status: "scheduled" },
  ],
  17: [{ time: "7:00 AM", title: "Install · Patel", status: "scheduled" }],
  19: [{ time: "10:30 AM", title: "Storm inspection", status: "scheduled" }],
  23: [{ time: "9:00 AM", title: "Skylight leak check", status: "scheduled" }],
  24: [{ time: "1:00 PM", title: "Adjuster re-inspect", status: "scheduled" }],
  27: [{ time: "8:00 AM", title: "Siding estimate", status: "cancelled" }],
};

const CAL_TODAY = 11;

function CalendarVisual() {
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const days = Array.from({ length: 35 }, (_, i) => i + 1);

  return (
    <Mock label="A month calendar for November 2026 with inspections, adjuster meetings, installs and walkthroughs, colored by scheduled, completed or cancelled.">
      <div className="min-w-[720px]">
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-3 text-base font-bold text-navy-950">
            November 2026
            <span className="flex gap-1 text-navy-900/60">
              <ChevronLeft className="size-4" />
              <ChevronRight className="size-4" />
            </span>
          </span>
          <span className="flex rounded-full bg-[var(--color-surface)] p-0.5 text-xs font-semibold ring-1 ring-[var(--color-border)]">
            <span className="rounded-full px-3 py-1 text-navy-900/70">Day</span>
            <span className="rounded-full px-3 py-1 text-navy-900/70">Week</span>
            <span className="rounded-full bg-brand px-3 py-1 text-white">Month</span>
          </span>
        </div>

        <div className="mt-3 flex gap-2">
          {(Object.keys(calStatus) as CalStatus[]).map((key) => (
            <span
              key={key}
              className={cn("rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1", calStatus[key].chip)}
            >
              {calStatus[key].label}
            </span>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-7 border-t border-l border-navy-900/10">
          {weekdays.map((d) => (
            <span
              key={d}
              className="border-r border-b border-navy-900/10 py-1.5 text-center text-[11px] font-semibold text-navy-900/60"
            >
              {d}
            </span>
          ))}
          {days.map((n) => {
            const date = n <= 30 ? n : n - 30;
            const outside = n > 30;
            return (
              <div
                key={n}
                className={cn(
                  "flex h-[88px] flex-col gap-1 overflow-hidden border-r border-b border-navy-900/10 p-1.5",
                  outside && "bg-[var(--color-surface)]",
                )}
              >
                <span
                  className={cn(
                    "ml-auto grid size-5 place-items-center rounded-full text-[11px] font-semibold",
                    date === CAL_TODAY && !outside
                      ? "bg-navy-950 text-white"
                      : outside
                        ? "text-navy-900/30"
                        : "text-navy-900/70",
                  )}
                >
                  {date}
                </span>
                {!outside &&
                  calEvents[n]?.map((e) => (
                    <span
                      key={e.title}
                      className={cn("block rounded-sm border-l-2 px-1.5 py-0.5", calStatus[e.status].event)}
                    >
                      <span className="block text-[9px] leading-tight text-navy-900/60">{e.time}</span>
                      <span className="block truncate text-[10px] leading-tight font-semibold text-navy-950">
                        {e.title}
                      </span>
                    </span>
                  ))}
              </div>
            );
          })}
        </div>
      </div>
    </Mock>
  );
}

/* Other mock screens ----------------------------------------------- */

function ChecklistVisual() {
  const items = [
    { label: "Purchase order sent", done: true },
    { label: "Work order assigned", done: true },
    { label: "Change order signed", done: true },
    { label: "Final inspection", done: false },
    { label: "Completion certificate", done: false },
  ];
  return (
    <Mock label="A job checklist with the purchase order, work order and change order done, and the final inspection and completion certificate pending.">
      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-3 rounded-md bg-public-panel px-3 py-2 text-sm text-navy-950"
          >
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full",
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
    { label: "Final invoice", who: "Miller residence", amount: "$18,400", status: "Paid", tone: "bg-public-success-panel text-public-success" },
    { label: "Supplier bill", who: "Shingle order", amount: "$6,120", status: "Due", tone: "bg-brand/10 text-brand-ink" },
    { label: "Commission", who: "J. Ruiz", amount: "$1,840", status: "Approved", tone: "bg-[var(--color-surface)] text-navy-900/80 ring-1 ring-[var(--color-border)]" },
    { label: "Deposit", who: "Patel residence", amount: "$5,000", status: "Paid", tone: "bg-public-success-panel text-public-success" },
    { label: "Supplier bill", who: "Gutters", amount: "$2,310", status: "Due", tone: "bg-brand/10 text-brand-ink" },
  ];
  return (
    <Mock label="Finance list with paid invoices and deposits, supplier bills due, and an approved commission.">
      <PanelHead title="Finance" meta="This month" />
      <ul className="space-y-2">
        {rows.map((row, i) => (
          <li
            key={i}
            className="flex items-center gap-3 rounded-md bg-public-panel px-3 py-2 text-navy-950"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold">{row.label}</span>
              <span className="block truncate text-xs text-navy-900/65">{row.who}</span>
            </span>
            <span className="text-sm font-semibold tabular-nums">{row.amount}</span>
            <span className={cn("w-20 rounded-full px-2 py-1 text-center text-xs font-bold", row.tone)}>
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
    { name: "Sales", members: ["JR", "AM", "KL"], rule: "% of sale" },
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
            {i < steps.length - 1 && <span className="h-px w-4 bg-navy-900/20" />}
          </li>
        ))}
      </ol>
      <ul className="mt-4 space-y-2">
        {teams.map((team) => (
          <li key={team.name} className="flex items-center gap-3 rounded-md bg-public-panel px-3 py-2">
            <span className="w-20 shrink-0 text-sm font-semibold text-navy-950">{team.name}</span>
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
  const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];
  return (
    <Mock label="A bar chart of revenue by month, rising to its highest in November.">
      <PanelHead title="Revenue by month" meta="Last 7 months" />
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold tracking-[-0.03em] text-navy-950">$412k</span>
        <span className="rounded-full bg-public-success-panel px-2 py-0.5 text-xs font-bold text-public-success">
          +18%
        </span>
      </div>
      <div className="mt-3 flex min-h-28 flex-1 items-end gap-2 pb-6">
        {[40, 62, 48, 78, 58, 92, 70].map((h, i) => (
          <span key={i} className="relative flex h-full flex-1 items-end">
            <span
              className="fx-grow block w-full origin-bottom rounded-t-sm bg-brand/60 group-hover:bg-brand/70"
              style={{ height: `${h}%`, animationDelay: `${i * 60}ms` }}
            />
            <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] text-navy-900/60">
              {months[i]}
            </span>
          </span>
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
      <div className="space-y-3">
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
          <div className="max-w-[85%] rounded-md rounded-bl-sm bg-public-panel p-3">
            <p className="text-sm text-navy-950">Done. It&apos;s on the calendar and assigned to the rep.</p>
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
    { label: "Roles & permissions", on: true },
    { label: "Suppliers & materials", on: false },
    { label: "Billing", on: true },
  ];
  return (
    <Mock label="Company settings for workflows, templates, commission rules, roles, suppliers and materials, and billing.">
      <PanelHead title="Company settings" meta="Admin" />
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
    group: "win",
    title: "Leads",
    body: "Capture every lead and turn it into a job, whatever the property.",
    tags: [],
    visual: <LeadsVisual />,
    span: "5",
    tone: "dark",
    frame: "bare",
    stage: "h-64",
  },
  {
    group: "win",
    title: "Projects",
    body: "Retail and insurance work kept apart, with the claim and every adjustment tracked on the job.",
    tags: [],
    visual: <ProjectsVisual />,
    span: "7",
    frame: "bare",
    stage: "h-64",
  },
  {
    group: "win",
    title: "Instant proposals",
    body: "Upload the carrier's insurance scope. AI turns it into a draft proposal you review and send.",
    tags: ["Insurance scope", "RCV & ACV", "Good · better · best", "E-signature"],
    visual: <AiProposalVisual />,
    span: "7",
    stage: "h-[22rem]",
    photo: {
      src: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
      alt: "Two roofers in high-visibility shirts working on a shingle roof.",
      position: "object-[50%_75%]",
    },
  },
  {
    group: "win",
    title: "Work Sequence",
    body: "Every project on one board, in the stages your company uses.",
    tags: ["Pipeline board", "Custom stages"],
    visual: <SequenceVisual />,
    span: "5",
    stage: "h-[22rem]",
  },
  {
    group: "run",
    title: "Calendar",
    body: "Appointments, jobs, tasks and inspections in one view. Switch between day, week and month, and see at a glance what's scheduled, done or cancelled.",
    tags: ["Appointments", "Jobs", "Inspections", "Day · week · month"],
    visual: <CalendarVisual />,
    span: "12",
    stage: "h-[26rem] sm:h-[30rem]",
  },
  {
    group: "run",
    title: "Job operations",
    body: "Orders, changes and sign-off for every job.",
    tags: ["Purchase orders", "Work orders", "Change orders"],
    visual: <ChecklistVisual />,
    span: "6",
    photo: {
      src: "/brand/pexels-jim-mclain-195344095-11467876.jpg",
      alt: "Workers laying clay tiles across a large roof.",
      position: "object-center",
    },
    stage: "h-[22rem]",
  },
  {
    group: "run",
    title: "Notifications",
    body: "Follow up on everything. The right people hear about each step as it happens.",
    tags: ["Every stage", "Assignments", "Signatures", "Payments"],
    visual: <NotificationsVisual />,
    span: "6",
    stage: "h-[22rem]",
    photo: {
      src: "/brand/pexels-ennis-zhu-511510942-16209099.jpg",
      alt: "A roofer in a hard hat and safety harness working on a tiled roof.",
      position: "object-[50%_35%]",
    },
  },
  {
    group: "paid",
    title: "Finance",
    body: "Invoices, supplier bills and commissions.",
    tags: ["Invoices", "Vendor bills", "Commissions"],
    visual: <FinanceVisual />,
    span: "5",
    stage: "h-80",
  },
  {
    group: "paid",
    title: "Team management",
    body: "Add members, group them into teams, and set how each team earns commission.",
    tags: ["Members", "Teams", "Roles", "Commission rules"],
    visual: <TeamVisual />,
    span: "7",
    tone: "dark",
    stage: "h-80",
    photo: {
      src: "/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg",
      alt: "A contractor in work gloves fastening boards with a power drill.",
      position: "object-center",
    },
  },
  {
    group: "company",
    title: "Analytics",
    body: "How each project and each person is performing.",
    tags: ["Projects", "Employees"],
    visual: <ReportsVisual />,
    span: "5",
  },
  {
    group: "company",
    title: "AI CRM Assistant",
    body: "Ask in text or by voice. It reads the page you're on and can take action.",
    tags: ["Voice input", "Attachments", "Actions"],
    visual: <AssistantVisual />,
    span: "7",
    photo: {
      src: "/brand/crew-brick-house-roof.jpg",
      alt: "A roofing team working on the roof of a brick house.",
      position: "object-[40%_center]",
    },
  },
  {
    group: "company",
    title: "Training",
    body: "Courses, assessments and AI voice mock calls.",
    tags: ["Courses", "Assessments", "Mock calls"],
    visual: <TrainingVisual />,
    span: "7",
    photo: {
      src: "/brand/pexels-guvo59-31762405.jpg",
      alt: "A roofer working from a lift on the roof of a red brick building.",
      position: "object-[60%_center]",
    },
  },
  {
    group: "company",
    title: "Company management",
    body: "Set up the company once: workflows, templates and rules.",
    tags: ["Templates", "Workflows", "Billing"],
    visual: <SettingsVisual />,
    span: "5",
  },
];

const chapters: { key: GroupKey; title: string; line: string }[] = [
  {
    key: "win",
    title: "Win the work",
    line: "Capture every lead, keep retail and insurance apart, and get proposals out the same day.",
  },
  {
    key: "run",
    title: "Run the job",
    line: "Schedules, orders, and sign-offs in one place, with the right people told at every step.",
  },
  {
    key: "paid",
    title: "Get paid",
    line: "Invoices, supplier bills, and commissions that are worked out for you.",
  },
  {
    key: "company",
    title: "Run the company",
    line: "See how every project and person is doing, train your team, and set the rules once.",
  },
];

export default function FeaturesOverview() {
  return (
    <section
      id="features"
      aria-labelledby="features-overview-heading"
      className="section scroll-mt-20 bg-[var(--color-surface)]"
    >
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="features-overview-heading" className="section-title max-w-xl">
            Every tool your roofing business <span className="text-brand-strong">runs on.</span>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-text-muted)] md:text-lg">
            From the first lead to the final payment, each stage of the job has
            a dedicated tool, all in one workspace.
          </p>
        </div>

        <nav aria-label="Feature chapters" className="mt-10 flex flex-wrap gap-2">
          {chapters.map((c) => (
            <a
              key={c.key}
              href={`#features-${c.key}`}
              className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-semibold text-navy-950 ring-1 ring-[var(--color-border)] transition-colors hover:bg-navy-950 hover:text-white hover:ring-navy-950"
            >
              {c.title}
            </a>
          ))}
        </nav>

        {chapters.map((c) => {
          const groupCards = cards.filter((card) => card.group === c.key);
          return (
            <div
              key={c.key}
              id={`features-${c.key}`}
              className="mt-16 scroll-mt-24 border-t border-navy-950/15 pt-8 lg:mt-20"
            >
              <div className="grid gap-3 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-baseline lg:gap-16">
                <h3 className="text-3xl font-bold tracking-[-0.03em] text-navy-950 md:text-4xl">
                  {c.title}
                </h3>
                <p className="max-w-lg text-base leading-relaxed text-[var(--color-text-muted)]">
                  {c.line}
                </p>
              </div>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
                {groupCards.map((card) => (
                  <Card key={card.title} {...card} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

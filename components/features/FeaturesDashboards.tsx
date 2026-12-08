"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  CircleDollarSign,
  ClipboardList,
  GraduationCap,
  HardHat,
  House,
  KanbanSquare,
  LayoutDashboard,
  Upload,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* Roles ----------------------------------------------------------- */

export type Role = {
  key: string;
  label: string;
  icon: LucideIcon;
  access: string;
  /** Title shown in the preview window bar. */
  window: string;
  line: string;
  nav: string[];
  screen: ReactNode;
};

/* Mock building blocks -------------------------------------------- */

function Tile({
  label,
  value,
  tone = "neutral",
}: {
  label: string;
  value: string;
  tone?: "neutral" | "brand" | "success";
}) {
  return (
    <div className="rounded-md bg-white p-4 ring-1 ring-navy-900/10">
      <p className="text-xs text-navy-900/75">{label}</p>
      <p
        className={cn(
          "mt-1 text-xl font-extrabold tracking-[-0.02em]",
          tone === "brand"
            ? "text-brand"
            : tone === "success"
              ? "text-public-success"
              : "text-navy-950",
        )}
      >
        {value}
      </p>
    </div>
  );
}

const pill = {
  success: "bg-public-success-panel text-public-success",
  brand: "bg-brand/10 text-brand",
  neutral: "bg-public-panel text-navy-950",
} as const;

function Rows({
  title,
  rows,
}: {
  title: string;
  rows: {
    title: string;
    detail: string;
    status: string;
    tone: keyof typeof pill;
  }[];
}) {
  return (
    <div className="rounded-md bg-white p-4 ring-1 ring-navy-900/10">
      <p className="text-sm font-bold text-navy-950">{title}</p>
      <ul className="mt-2">
        {rows.map((row) => (
          <li
            key={row.title}
            className="flex items-center gap-3 border-b border-navy-900/10 py-2 last:border-b-0"
          >
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-navy-950">
                {row.title}
              </span>
              <span className="block truncate text-xs text-navy-900/75">
                {row.detail}
              </span>
            </span>
            <span
              className={cn(
                "shrink-0 rounded-full px-2 py-1 text-xs font-bold",
                pill[row.tone],
              )}
            >
              {row.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Bars() {
  return (
    <div className="rounded-md bg-white p-4 ring-1 ring-navy-900/10">
      <p className="text-sm font-bold text-navy-950">Revenue by month</p>
      <div className="mt-4 flex h-24 items-end gap-2">
        {[38, 52, 46, 64, 58, 80, 72, 90].map((h, i) => (
          <span
            key={i}
            className="w-full rounded-t-sm bg-brand/70 last:bg-brand"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </div>
  );
}

/* Screens --------------------------------------------------------- */

const ownerScreen = (
  <div className="grid gap-3">
    <div className="grid grid-cols-3 gap-3">
      <Tile label="Open pipeline" value="$412k" />
      <Tile label="Jobs in progress" value="14" tone="brand" />
      <Tile label="Collected" value="$96k" tone="success" />
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      <Bars />
      <Rows
        title="Needs attention"
        rows={[
          {
            title: "Commission requests",
            detail: "3 waiting for review",
            status: "Review",
            tone: "brand",
          },
          {
            title: "Supplier bill",
            detail: "Shingle order",
            status: "Due Fri",
            tone: "neutral",
          },
          {
            title: "Final invoice",
            detail: "Oak Street job",
            status: "Paid",
            tone: "success",
          },
        ]}
      />
    </div>
  </div>
);

const employeeScreen = (
  <div className="grid gap-3">
    <div className="grid grid-cols-3 gap-3">
      <Tile label="My leads" value="9" />
      <Tile label="Appointments today" value="3" tone="brand" />
      <Tile label="Commission approved" value="$1,785" tone="success" />
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      <Rows
        title="Today"
        rows={[
          {
            title: "Inspection",
            detail: "Maple Avenue · 9:00 AM",
            status: "Next",
            tone: "brand",
          },
          {
            title: "Proposal walkthrough",
            detail: "Pine Court · 1:30 PM",
            status: "1:30",
            tone: "neutral",
          },
          {
            title: "Adjuster meeting",
            detail: "Oak Street · 4:00 PM",
            status: "4:00",
            tone: "neutral",
          },
        ]}
      />
      <Rows
        title="My tasks"
        rows={[
          {
            title: "Call back new lead",
            detail: "Assigned this morning",
            status: "Today",
            tone: "brand",
          },
          {
            title: "Upload inspection photos",
            detail: "Maple Avenue",
            status: "Today",
            tone: "neutral",
          },
          {
            title: "Send change order",
            detail: "Pine Court",
            status: "Done",
            tone: "success",
          },
        ]}
      />
    </div>
  </div>
);

const subScreen = (
  <div className="grid gap-3">
    <div className="flex flex-wrap gap-2">
      {["All", "Assigned", "In progress", "Completed"].map((f, i) => (
        <span
          key={f}
          className={cn(
            "rounded-full px-3 py-1 text-xs font-semibold",
            i === 2
              ? "bg-navy-950 text-white"
              : "bg-white text-navy-950 ring-1 ring-navy-900/10",
          )}
        >
          {f}
        </span>
      ))}
    </div>
    <div className="rounded-md bg-white p-4 ring-1 ring-navy-900/10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-navy-950">Tear-off & install</p>
          <p className="text-xs text-navy-900/75">
            Work order #318 · Materials list and photos attached
          </p>
        </div>
        <span
          className={cn("rounded-full px-2 py-1 text-xs font-bold", pill.brand)}
        >
          In progress
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-4 gap-1">
        {["Assigned", "Started", "Completed", "Invoiced"].map((s, i) => (
          <li key={s} className="grid gap-1.5">
            <span
              className={cn(
                "h-1.5 rounded-full",
                i <= 1 ? "bg-brand" : "bg-navy-900/10",
              )}
            />
            <span
              className={cn(
                "text-[11px] font-semibold",
                i === 1 ? "text-navy-950" : "text-navy-900/60",
              )}
            >
              {s}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-brand px-4 py-2 text-xs font-bold text-white">
          Mark completed
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-navy-950 ring-1 ring-navy-900/15">
          <Upload className="size-3" /> Upload invoice
        </span>
      </div>
    </div>
    <Rows
      title="Assigned to you"
      rows={[
        {
          title: "Gutter install",
          detail: "Work order #322",
          status: "Assigned",
          tone: "neutral",
        },
        {
          title: "Ridge vent repair",
          detail: "Work order #301",
          status: "Completed",
          tone: "success",
        },
      ]}
    />
  </div>
);

const homeownerScreen = (
  <div className="grid gap-3">
    <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-navy-900/10">
      {["Proposals", "Scheduled jobs", "Change orders", "Payments"].map(
        (t, i) => (
          <span
            key={t}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold",
              i === 0 ? "bg-navy-950 text-white" : "text-navy-900/75",
            )}
          >
            {t}
          </span>
        ),
      )}
    </div>
    <div className="overflow-hidden rounded-md bg-white ring-1 ring-navy-900/10 sm:grid sm:grid-cols-[10rem_minmax(0,1fr)]">
      <div className="relative h-32 sm:h-auto">
        <Image
          src="/brand/crew-brick-house-roof.jpg"
          alt=""
          fill
          sizes="160px"
          className="object-cover"
        />
      </div>
      <div className="p-4">
        <p className="text-sm font-bold text-navy-950">
          Roof replacement proposal
        </p>
        <p className="text-xs text-navy-900/75">
          Inspection report and photos included
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {["Good", "Better", "Best"].map((t, i) => (
            <span
              key={t}
              className={cn(
                "rounded-md px-2 py-2 text-center text-xs font-bold",
                i === 1
                  ? "bg-brand/10 text-brand ring-2 ring-brand"
                  : "bg-public-panel text-navy-950",
              )}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <span className="rounded-full bg-brand px-4 py-2 text-xs font-bold text-white">
            Sign & accept
          </span>
          <span className="rounded-full bg-white px-4 py-2 text-xs font-bold text-navy-950 ring-1 ring-navy-900/15">
            Download PDF
          </span>
        </div>
      </div>
    </div>
    <Rows
      title="Payments"
      rows={[
        {
          title: "Deposit",
          detail: "Paid at signing",
          status: "Paid",
          tone: "success",
        },
        {
          title: "Final invoice",
          detail: "Due when the job is complete",
          status: "Upcoming",
          tone: "neutral",
        },
      ]}
    />
  </div>
);

export const roles: Role[] = [
  {
    key: "owner",
    window: "Owner dashboard",
    label: "Owner",
    icon: LayoutDashboard,
    access: "Whole company",
    line: "Pipeline, revenue and anything waiting on you, across every team.",
    nav: [
      "Dashboard",
      "Projects",
      "Work Force",
      "Calendar",
      "Finance",
      "Reports",
    ],
    screen: ownerScreen,
  },
  {
    key: "employee",
    window: "Employee dashboard",
    label: "Employees",
    icon: UserRound,
    access: "Their own work",
    line: "Each person sees their leads, appointments, tasks and commission.",
    nav: ["Dashboard", "Projects", "Calendar", "My Commissions", "Resources"],
    screen: employeeScreen,
  },
  {
    key: "sub",
    window: "Subcontractor dashboard",
    label: "Subcontractors",
    icon: HardHat,
    access: "Own sign-in",
    line: "Assigned jobs and work orders. Start, complete and invoice from one screen.",
    nav: ["Dashboard", "Jobs"],
    screen: subScreen,
  },
  {
    key: "homeowner",
    window: "Your roofing project",
    label: "Homeowners",
    icon: House,
    access: "No sign-in · shared link",
    line: "Review and sign proposals, follow the job and see payments.",
    nav: [],
    screen: homeownerScreen,
  },
];

export const navIcons: Record<string, LucideIcon> = {
  Dashboard: LayoutDashboard,
  Projects: BriefcaseBusiness,
  "Work Force": Users,
  Calendar: CalendarDays,
  Finance: CircleDollarSign,
  Reports: BarChart3,
  "My Commissions": CircleDollarSign,
  Resources: GraduationCap,
  Jobs: ClipboardList,
};

/* Section --------------------------------------------------------- */

export default function FeaturesDashboards() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const role = roles[active];

  // Arrow keys move between tabs, as the ARIA tabs pattern expects.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (active + keys[event.key] + roles.length) % roles.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="dashboards"
      aria-labelledby="dashboards-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="dashboards-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
          >
            A dashboard for <span className="text-brand">every role.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-900/75 sm:text-lg">
            Everyone signs in to the view that fits their job. Homeowners just
            open a link.
          </p>
        </div>

        {/* Role tabs */}
        <div
          role="tablist"
          aria-label="Dashboards"
          onKeyDown={onKeyDown}
          className="mt-12 grid grid-cols-2 justify-center border-b border-navy-900/10 sm:flex sm:flex-wrap"
        >
          {roles.map((r, i) => {
            const Icon = r.icon;
            const selected = i === active;
            return (
              <button
                key={r.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${r.key}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "-mb-px inline-flex min-h-12 items-center justify-center gap-2 border-b-[3px] px-3 py-3 text-sm font-bold transition-colors duration-200 sm:px-6 sm:text-base",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950",
                  selected
                    ? "border-brand text-navy-950"
                    : "border-transparent text-navy-900/75 hover:bg-public-panel hover:text-navy-950",
                )}
              >
                <Icon
                  aria-hidden
                  className={cn("size-[18px]", selected ? "text-brand" : "text-navy-900/50")}
                />
                {r.label}
              </button>
            );
          })}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${role.key}`}
          className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          {/* Role copy */}
          <div
            key={role.key}
            className="lg:col-span-4 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
          >
            <span className="inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-bold text-brand">
              {role.access}
            </span>
            <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-4xl">
              {role.label}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-navy-900/75 sm:text-lg">
              {role.line}
            </p>
            {role.nav.length > 0 && (
              <ul
                aria-label={`${role.label} dashboard sections`}
                className="mt-6 grid gap-2.5 border-t border-navy-900/10 pt-6"
              >
                {role.nav.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-semibold text-navy-950"
                  >
                    <span className="grid size-5 place-items-center rounded-full bg-brand/10 text-brand">
                      <Check aria-hidden className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Dashboard preview */}
          <div
            role="img"
            aria-label={`Preview of the ${role.label.toLowerCase()} dashboard.`}
            className="overflow-hidden rounded-lg border border-navy-900/10 bg-white shadow-raised lg:col-span-8"
          >
            <div aria-hidden="true">
              {/* Window bar */}
              <div className="flex items-center gap-3 bg-navy-950 px-4 py-3 text-white">
                <span className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                </span>
                <p className="min-w-0 flex-1 truncate text-sm font-bold">
                  {role.window}
                </p>
                <span className="text-xs text-white/70">RoofX</span>
                <Bell className="size-4 text-brand" />
              </div>

              <div
                key={role.key}
                className={cn(
                  "grid min-h-96 bg-public-panel motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300",
                  role.nav.length > 0 && "sm:grid-cols-[11rem_minmax(0,1fr)]",
                )}
              >
                {role.nav.length > 0 && (
                  <ul className="hidden border-r border-navy-900/10 bg-white py-2 sm:block">
                    {role.nav.map((item, i) => {
                      const Icon = navIcons[item] ?? KanbanSquare;
                      return (
                        <li
                          key={item}
                          className={cn(
                            "flex items-center gap-2 px-4 py-2 text-sm font-semibold",
                            i === 0
                              ? "bg-public-peach text-navy-950 shadow-[inset_3px_0_0_var(--color-brand)]"
                              : "text-navy-900/75",
                          )}
                        >
                          <Icon
                            className={cn(
                              "size-4",
                              i === 0 ? "text-brand" : "text-navy-900/50",
                            )}
                          />
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                )}
                <div className="p-4 sm:p-6">{role.screen}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

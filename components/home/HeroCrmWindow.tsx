"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BadgeCheck,
  Banknote,
  Bell,
  CalendarDays,
  ChevronDown,
  Clock,
  FileCheck2,
  Hammer,
  HardHat,
  Home,
  LayoutGrid,
  MapPin,
  Settings,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { cn } from "@/lib/utils";

type StageKey =
  | "all"
  | "lead"
  | "appointment"
  | "proposal"
  | "followup"
  | "contract"
  | "progress"
  | "completed";

type NavKey =
  | "Projects"
  | "Work Force"
  | "Calendar"
  | "Finance"
  | "Reports"
  | "Work Sequence"
  | "Resources";

const navItems: NavKey[] = [
  "Projects",
  "Work Force",
  "Calendar",
  "Finance",
  "Reports",
  "Work Sequence",
  "Resources",
];

type KpiCard = {
  label: string;
  value: string;
  delta: string;
  cardClass: string;
  iconColor: string;
  Icon: typeof Banknote;
};

const kpiCards: KpiCard[] = [
  {
    label: "Total Revenue",
    value: "$482.6K",
    delta: "+14%",
    cardClass: "border-[#F37021]/30 bg-[#FFF6F0]",
    iconColor: "text-[#E8641A]",
    Icon: Banknote,
  },
  {
    label: "Active Jobs",
    value: "42",
    delta: "+8%",
    cardClass: "border-sky-300/60 bg-[#F3FAFF]",
    iconColor: "text-sky-500",
    Icon: Hammer,
  },
  {
    label: "Insurance Jobs",
    value: "28",
    delta: "+12%",
    cardClass: "border-rose-300/60 bg-[#FFF5F5]",
    iconColor: "text-rose-500",
    Icon: ShieldCheck,
  },
  {
    label: "Scheduled Jobs",
    value: "19",
    delta: "84%",
    cardClass: "border-amber-300/60 bg-[#FFFBEB]",
    iconColor: "text-amber-500",
    Icon: HardHat,
  },
  {
    label: "Completed Jobs",
    value: "31",
    delta: "+18%",
    cardClass: "border-emerald-300/60 bg-[#F2FBF5]",
    iconColor: "text-emerald-600",
    Icon: Home,
  },
];

const sequenceStages: {
  key: Exclude<StageKey, "all">;
  label: string;
  count: number;
  borderClass: string;
}[] = [
  { key: "lead", label: "Lead", count: 64, borderClass: "border-b-slate-400" },
  { key: "appointment", label: "Appointment", count: 38, borderClass: "border-b-slate-700" },
  { key: "proposal", label: "Estimate / Proposal", count: 29, borderClass: "border-b-[#1E1B4B]" },
  { key: "followup", label: "Follow Up", count: 18, borderClass: "border-b-rose-500" },
  { key: "contract", label: "Contract Signed / Down...", count: 14, borderClass: "border-b-lime-600" },
  { key: "progress", label: "Work In Progress", count: 11, borderClass: "border-b-violet-500" },
  { key: "completed", label: "Completed", count: 31, borderClass: "border-b-emerald-600" },
];

type DemoJob = {
  id: string;
  address: string;
  stage: Exclude<StageKey, "all">;
  status: string;
  statusTone: "sky" | "amber" | "indigo" | "emerald";
  tag: string;
};

const demoJobs: DemoJob[] = [
  {
    id: "RX-26041",
    address: "418 Maple Ridge Ln, Oakbrook",
    stage: "appointment",
    status: "Scheduled",
    statusTone: "sky",
    tag: "All Day",
  },
  {
    id: "RX-26038",
    address: "920 Birchwood Ct, Fairview",
    stage: "progress",
    status: "In Progress",
    statusTone: "amber",
    tag: "Insurance",
  },
  {
    id: "RX-26034",
    address: "115 Cedarbrook Way, Westfield",
    stage: "proposal",
    status: "Proposal Sent",
    statusTone: "indigo",
    tag: "Retail",
  },
  {
    id: "RX-26029",
    address: "742 Willow Creek Dr, Brookside",
    stage: "completed",
    status: "Completed",
    statusTone: "emerald",
    tag: "Final Paid",
  },
];

const demoAppointments = [
  {
    title: "Remove existing shingles & inspect decking",
    when: "Dec 12 · 10:00 AM",
    projectId: "RX-26041",
    badge: "Estimate",
    stage: "appointment" as const,
  },
  {
    title: "Initial hail & north slope inspection",
    when: "Dec 14 · 10:00 AM",
    projectId: "RX-26038",
    badge: "Inspection",
    stage: "lead" as const,
  },
  {
    title: "Homeowner scope & shingle review",
    when: "Dec 15 · 2:30 PM",
    projectId: "RX-26034",
    badge: "Estimate",
    stage: "proposal" as const,
  },
];

const demoActivity = [
  {
    id: "act-1",
    time: "2 hours ago",
    summary:
      "Alex Rivera created an appointment for Miller residence / RX-26041",
    extra:
      "Remove existing roofing materials, inspect roof decking, and confirm ridge vent scope before install.",
    expandable: true,
  },
  {
    id: "act-2",
    time: "Yesterday",
    summary:
      "Homeowner accepted proposal for Patel residence / RX-26038 (Full replacement)",
    extra: "",
    expandable: false,
  },
  {
    id: "act-3",
    time: "2 days ago",
    summary: "Maria Chen sent insurance supplement for Nguyen residence / RX-26034",
    extra: "",
    expandable: false,
  },
];

const statusPillClass: Record<DemoJob["statusTone"], string> = {
  sky: "bg-sky-500 text-white",
  amber: "bg-amber-400 text-navy-950",
  indigo: "bg-navy-950 text-white",
  emerald: "bg-emerald-600 text-white",
};

export function HeroCrmWindow() {
  const [activeNav, setActiveNav] = useState<NavKey>("Projects");
  const [expandedActivity, setExpandedActivity] = useState(false);
  const visibleJobs = demoJobs.slice(0, 3);

  return (
    <div
      className="relative mx-auto w-full max-w-[1220px] rounded-2xl border border-navy-900/12 bg-white/95 p-1.5 shadow-[0_28px_80px_-20px_rgb(0_24_64/20%),0_4px_20px_-4px_rgb(0_24_64/8%)] backdrop-blur-sm sm:p-2"
    >
      <div className="overflow-hidden rounded-[12px] border border-navy-900/10 bg-[#f6f8fc]">
        {/* Top Navy App Bar */}
        <div className="flex items-center justify-between gap-4 bg-[#071D49] px-4 py-2.5 text-white sm:px-5">
          <div className="flex min-w-0 items-center gap-4 lg:gap-6">
            <div className="flex shrink-0 items-center gap-3">
              <Image
                src="/roofx-logo-white.svg"
                alt="RoofX workspace"
                width={102}
                height={22}
                className="h-5 w-auto"
              />
              <span
                aria-hidden="true"
                className="grid size-7 place-items-center rounded-md border border-brand/50 bg-brand/15 text-brand"
              >
                <LayoutGrid className="size-4" />
              </span>
            </div>

            <nav aria-label="Product demo navigation" className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const active = activeNav === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setActiveNav(item);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                      active
                        ? "bg-white/12 text-white"
                        : "text-white/80 hover:bg-white/8 hover:text-white",
                    )}
                  >
                    {item}
                    <ChevronDown aria-hidden="true" className="size-3 opacity-60" />
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-white/75 sm:inline-flex" aria-hidden="true">
              <Settings className="size-4" />
            </span>
            <span className="relative inline-flex text-white/85" aria-hidden="true">
              <Bell className="size-4" />
              <span className="absolute -top-1.5 -right-2 rounded-full bg-rose-500 px-1 text-[9px] leading-tight font-bold text-white">
                4
              </span>
            </span>
            <div className="flex items-center gap-2 pl-1">
              <span className="grid size-7 place-items-center rounded-full bg-white text-[11px] font-bold text-[#071D49]">
                AR
              </span>
              <div className="hidden text-left leading-tight sm:block">
                <p className="text-[11px] font-semibold text-white">Alex Rivera</p>
                <p className="text-[10px] text-white/65">alex@summitroofing.example</p>
              </div>
            </div>
          </div>
        </div>

        {/* Welcome Header + KPI Stat Row with subtle roof backdrop */}
        <div className="relative overflow-hidden border-b border-navy-900/8 bg-white px-4 pt-5 pb-5 sm:px-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-3/4 opacity-[0.07] [mask-image:linear-gradient(to_left,black_20%,transparent_90%)]"
          >
            <Image
              src="/brand/crew-brick-house-roof.jpg"
              alt=""
              fill
              sizes="900px"
              className="object-cover object-[50%_20%]"
            />
          </div>

          <div className="relative">
            <p className="text-base font-bold text-navy-950 sm:text-lg">
              Welcome, Alex Rivera
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              Here&apos;s what&apos;s happening in your business.
            </p>

            {/* 5 KPI Cards */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {kpiCards.map(({ label, value, delta, cardClass, iconColor, Icon }) => (
                <div
                  key={label}
                  className={cn(
                    "relative flex flex-col justify-between rounded-xl border p-3.5 transition-transform duration-200 hover:-translate-y-0.5",
                    cardClass,
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium text-navy-900/75">{label}</p>
                      <p className="mt-1 text-xl font-extrabold tracking-tight text-navy-950 tabular-nums sm:text-2xl">
                        {value}
                      </p>
                    </div>
                    <Icon
                      aria-hidden="true"
                      className={cn("size-7 shrink-0 opacity-85", iconColor)}
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="mt-2 text-right font-mono text-[11px] font-semibold text-navy-900/60">
                    {delta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Work Sequence Overview */}
        <div className="border-b border-navy-900/8 bg-white px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-navy-950">
              Work Sequence Overview
            </p>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {sequenceStages.map((stage) => {
              return (
                <div
                  key={stage.key}
                  className={cn(
                    "rounded-lg border border-navy-900/8 border-b-[3px] bg-[#fafbfd] px-3 py-2.5 text-center",
                    stage.borderClass,
                  )}
                >
                  <p className="truncate text-[11px] font-semibold text-navy-950">
                    {stage.label}
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-navy-950 tabular-nums">
                    {stage.count}{" "}
                    <span className="font-normal text-[var(--color-text-muted)]">
                      Jobs
                    </span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom 3-Column Feed: Recent Jobs, Upcoming Appointments, Recent Activity */}
        <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-3">
          {/* Column 1: Recent Jobs */}
          <div className="rounded-xl border border-navy-900/8 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-navy-950">Recent Jobs</p>
              <span className="text-xs font-semibold text-brand-ink">View All</span>
            </div>

            <div className="mt-3 space-y-2.5">
              {visibleJobs.map((job) => (
                <div
                  key={job.id}
                  className="rounded-lg border border-navy-900/8 bg-[#fafbfd]/70 p-3 transition-colors hover:border-navy-900/20 hover:bg-white"
                >
                  <p className="text-xs font-bold text-navy-950">
                    Project ID: {job.id}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--color-text-muted)]">
                    <MapPin aria-hidden="true" className="size-3 shrink-0" />
                    <span className="truncate">{job.address}</span>
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                        statusPillClass[job.statusTone],
                      )}
                    >
                      {job.status}
                    </span>
                    <span className="rounded-full border border-navy-900/10 bg-white px-2.5 py-0.5 text-[10px] font-medium text-navy-900/70">
                      {job.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Upcoming Appointments */}
          <div className="rounded-xl border border-navy-900/8 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-navy-950">
                Upcoming Appointments
              </p>
              <span className="text-xs font-semibold text-brand-ink">View All</span>
            </div>

            <div className="mt-3 space-y-2.5">
              {demoAppointments.map((appt) => (
                <div
                  key={appt.title}
                  className="rounded-lg border border-navy-900/8 bg-[#fafbfd]/70 p-3 transition-colors hover:border-navy-900/20 hover:bg-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="line-clamp-2 text-xs font-bold text-navy-950">
                      {appt.title}
                    </p>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--color-text-muted)]">
                      {appt.when}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] text-navy-900/75 ring-1 ring-navy-900/8">
                      Project ID: {appt.projectId}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-navy-900/12 bg-white px-2 py-0.5 text-[10px] font-semibold text-navy-950">
                      <CalendarDays aria-hidden="true" className="size-2.5 text-brand" />
                      {appt.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Recent Activity */}
          <div className="rounded-xl border border-navy-900/8 bg-white p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-navy-950">Recent Activity</p>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-public-success">
                <BadgeCheck aria-hidden="true" className="size-3.5" />
                Live
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {demoActivity.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-2.5 rounded-lg border border-navy-900/8 bg-[#fafbfd]/70 p-3"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-white text-navy-900/70 ring-1 ring-navy-900/10">
                    {item.expandable ? (
                      <UserPlus aria-hidden="true" className="size-3" />
                    ) : (
                      <FileCheck2 aria-hidden="true" className="size-3" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1 text-[10px] text-[var(--color-text-muted)]">
                      <Clock aria-hidden="true" className="size-2.5" />
                      {item.time}
                    </p>
                    <p className="mt-0.5 text-xs font-medium leading-snug text-navy-950">
                      {item.summary}
                    </p>
                    {item.expandable && expandedActivity && (
                      <p className="mt-1 text-[11px] leading-relaxed text-[var(--color-text-muted)]">
                        {item.extra}
                      </p>
                    )}
                    {item.expandable && (
                      <button
                        type="button"
                        onClick={() => {
                          setExpandedActivity((prev) => !prev);
                        }}
                        className="mt-1 text-[11px] font-semibold text-brand-ink hover:underline"
                      >
                        {expandedActivity ? "Show less" : "Show more"}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

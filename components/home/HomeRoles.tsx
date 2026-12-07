import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CalendarCheck,
  Check,
  HardHat,
  House,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";

type Role = {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
  access?: string;
};

const officeRoles: Role[] = [
  {
    icon: ShieldCheck,
    title: "Owners & admins",
    description: "Set up the company and decide who sees what.",
    items: [
      "Company details, templates, and catalogs",
      "Roles and permissions for every teammate",
      "Plans, seats, and billing in one place",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Office & managers",
    description: "Keep the schedule and paperwork moving.",
    items: [
      "Appointments, jobs, tasks, and inspections on one calendar",
      "Proposals, change orders, and invoices",
      "Every job tracked stage by stage",
    ],
  },
  {
    icon: HardHat,
    title: "Sales & field staff",
    description: "Work the leads and jobs assigned to you.",
    items: [
      "Retail and insurance leads",
      "Inspection checklists and photo uploads",
      "Tasks and job details",
    ],
  },
];

const outsideRoles: Role[] = [
  {
    icon: Wrench,
    title: "Subcontractors",
    description:
      "Invite subs to their own portal, separate from your office CRM.",
    access: "Own sign-in",
    items: [
      "Email invitation and their own password",
      "Separate subcontractor sign-in",
      "Assigned jobs and work-order details",
      "Profile and notifications",
    ],
  },
  {
    icon: House,
    title: "Homeowners",
    description: "Customers follow their project from links you share.",
    access: "No sign-in",
    items: [
      "Review quote options, then sign and accept",
      "Review and sign change orders",
      "See project details, schedules, and invoices",
      "Send your team a message",
    ],
  },
];

function GroupLabel({
  icon: Icon,
  children,
  tone = "light",
}: {
  icon: LucideIcon;
  children: string;
  tone?: "light" | "dark";
}) {
  return (
    <h3
      className={`flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase ${
        tone === "dark" ? "text-white/75" : "text-navy-900/75"
      }`}
    >
      <Icon aria-hidden className="size-4 text-brand" />
      {children}
    </h3>
  );
}

function OfficeCard({ role }: { role: Role }) {
  const { icon: Icon, title, description, items } = role;
  return (
    <li className="relative isolate flex flex-col overflow-hidden rounded-lg bg-white p-6 shadow-resting ring-1 ring-navy-900/8 sm:p-8">
      <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-brand" />
      <Icon
        aria-hidden
        strokeWidth={1.25}
        className="pointer-events-none absolute -top-4 -right-8 -z-10 size-40 text-brand/10"
      />
      <h4 className="text-xl font-extrabold tracking-[-0.02em] text-navy-950">
        {title}
      </h4>
      <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
        {description}
      </p>
      <ul className="mt-6 grid gap-3 border-t border-navy-900/8 pt-6 text-sm text-navy-900/75">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-public-success"
              strokeWidth={2.5}
            />
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}

function OutsideRole({ role }: { role: Role }) {
  const { icon: Icon, title, description, items, access } = role;
  return (
    <li className="relative isolate py-8 first:pt-0 last:pb-0">
      <Icon
        aria-hidden
        strokeWidth={1.25}
        className="pointer-events-none absolute -top-4 right-0 -z-10 size-48 text-white/5"
      />
      <div className="flex flex-wrap items-center gap-4">
        <h4 className="text-2xl font-extrabold tracking-[-0.02em] text-white">
          {title}
        </h4>
        {access && (
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white ring-1 ring-white/15">
            {access}
          </span>
        )}
      </div>
      <p className="mt-4 max-w-md text-base leading-relaxed text-white/80">
        {description}
      </p>
      <ul className="mt-6 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 rounded-md bg-white/6 p-4 ring-1 ring-white/10"
          >
            <Check
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-brand"
              strokeWidth={2.5}
            />
            {item}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function HomeRoles() {
  return (
    <section
      aria-labelledby="roles-heading"
      className="relative isolate bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="roles-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
          >
            The right view for <span className="text-brand">everyone on the job.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-900/75 sm:text-lg">
            Your office team works in the CRM. Subcontractors and homeowners
            get their own simpler views, so they see only what is meant for
            them.
          </p>
        </div>

        {/* Inside your office */}
        <div className="mt-12 rounded-lg bg-public-panel p-4 ring-1 ring-navy-900/5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 px-2 sm:px-0">
            <GroupLabel icon={Building2}>Inside your office</GroupLabel>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-950 ring-1 ring-navy-900/8">
              Office CRM
            </span>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {officeRoles.map((role) => (
              <OfficeCard key={role.title} role={role} />
            ))}
          </ul>
        </div>

        {/* Outside your office */}
        <div className="mt-6 grid overflow-hidden rounded-lg bg-navy-950 lg:grid-cols-2">
          <div className="relative min-h-64 sm:min-h-80">
            <Image
              src="/brand/crew-brick-house-roof.jpg"
              alt="A roofing crew working on the roof of a brick house, with ladders against the walls and materials on the lawn."
              fill
              sizes="(min-width: 1152px) 576px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[40%_center]"
            />
          </div>
          <div className="relative overflow-hidden p-6 sm:p-12">
            <GroupLabel icon={MapPin} tone="dark">
              Outside your office
            </GroupLabel>
            <ul className="mt-8 divide-y divide-white/10">
              {outsideRoles.map((role) => (
                <OutsideRole key={role.title} role={role} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

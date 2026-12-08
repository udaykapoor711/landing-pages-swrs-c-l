import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  CalendarDays,
  ClipboardList,
  FilePen,
  Receipt,
  ShieldCheck,
} from "lucide-react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import { FeatureRow, SectionHeading } from "@/components/features/FeatureRow";
import {
  AssistantMock,
  InsuranceScopeMock,
  MockCallMock,
  PipelineMock,
  ProposalMock,
  StatusTrackMock,
} from "@/components/features/mockups";

/* Pipeline ---------------------------------------------------------- */

export function FeaturesPipeline() {
  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="pipeline-heading"
          lede="Every project on one board, by stage."
        >
          See every job <span className="text-brand">move.</span>
        </SectionHeading>
        <div className="mt-12">
          <PipelineMock />
        </div>
      </div>
    </section>
  );
}

/* Proposals: insurance AI + good/better/best ----------------------- */

export function FeaturesProposals() {
  return (
    <section
      aria-labelledby="proposals-heading"
      className="relative isolate overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="proposals-heading">
          Proposals that <span className="text-brand">write themselves.</span>
        </SectionHeading>

        <div className="mt-16 grid gap-24">
          <FeatureRow
            id="insurance"
            title="Upload the carrier scope. Get a draft."
            body="AI reads the estimate PDF and builds the proposal, line by line."
            points={["RCV, depreciation, ACV", "Work not doing", "Upgrades"]}
            visual={<InsuranceScopeMock />}
          />
          <FeatureRow
            id="proposals"
            reverse
            title="Good, better, best. Signed online."
            body="Homeowners pick an option and sign from a link."
            points={["Multi-quote", "E-signature", "Payment schedules"]}
            visual={<ProposalMock />}
          />
        </div>
      </div>
    </section>
  );
}

/* People: homeowners, subcontractors, sales reps ------------------- */

const people = [
  {
    title: "Homeowners",
    line: "Review, sign and pay. No account needed.",
    image: "/brand/pexels-rstephens-37677476.jpg",
    alt: "A roofing crew replacing the roof of a large brick home, with ladders against the walls.",
    position: "object-center",
    mock: (
      <StatusTrackMock
        label="A homeowner proposal moving from Sent to Viewed to Accepted."
        heading="Your roof proposal"
        sub="Chen residence"
        steps={["Sent", "Viewed", "Accepted"]}
        value="$17,850"
      />
    ),
  },
  {
    title: "Subcontractors",
    line: "Their own portal for jobs, work orders and invoices.",
    image: "/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg",
    alt: "A contractor in work gloves fastening boards with a power drill.",
    position: "object-center",
    mock: (
      <StatusTrackMock
        label="A subcontractor job moving from Assigned to Started to Completed to Invoiced."
        heading="Tear-off & install"
        sub="Work order #318"
        steps={["Assigned", "Started", "Completed", "Invoiced"]}
        interval={1300}
      />
    ),
  },
  {
    title: "Sales reps",
    line: "Commissions tracked from request to payout.",
    image: "/brand/troy-allen-4arSmRCsjWU-unsplash.jpg",
    alt: "Two roofers working on the peak of a roof wrapped in house wrap, under a clear sky.",
    position: "object-[50%_85%]",
    mock: (
      <StatusTrackMock
        label="A commission request moving from Pending to Approved to Paid."
        heading="Final commission"
        sub="Martinez residence"
        steps={["Pending", "Approved", "Paid"]}
        value="$1,785"
        interval={1700}
      />
    ),
  },
];

export function FeaturesPeople() {
  return (
    <section
      id="people"
      aria-labelledby="people-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="people-heading"
          lede="Simple views for the people outside your office."
        >
          Everyone in the loop.{" "}
          <span className="text-brand">Nobody chasing.</span>
        </SectionHeading>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {people.map((p) => (
            <li key={p.title} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-navy-950">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1152px) 368px, (min-width: 768px) 33vw, 100vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${p.position}`}
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-navy-950/70 via-transparent to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3">{p.mock}</div>
              </div>
              <h3 className="mt-5 text-xl font-extrabold tracking-[-0.02em] text-navy-950">
                {p.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-navy-900/75">
                {p.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* AI: training + assistant ---------------------------------------- */

export function FeaturesAI() {
  return (
    <section
      id="ai"
      aria-labelledby="ai-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl overflow-hidden rounded-lg bg-navy-950 px-6 py-12 sm:px-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="ai-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-white sm:text-5xl"
          >
            AI that <span className="text-brand">works the job</span> with you.
          </h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <MockCallMock />
            <h3 className="mt-5 text-xl font-extrabold text-white">
              Train with AI mock calls
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/70">
              Courses, assessments and voice practice in one place.
            </p>
          </div>
          <div>
            <AssistantMock />
            <h3 className="mt-5 text-xl font-extrabold text-white">
              Ask the CRM assistant
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/70">
              Type or talk. It finds records and takes action.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Bento: everything else ------------------------------------------ */

function MiniBars() {
  return (
    <div aria-hidden="true" className="flex h-16 items-end gap-1.5">
      {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
        <span
          key={i}
          className="fx-grow w-full origin-bottom rounded-t-sm bg-brand/80 last:bg-brand"
          style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
        />
      ))}
    </div>
  );
}

function MiniWeek() {
  const events = [
    { d: 0, top: 10, h: 30, tone: "bg-brand" },
    { d: 1, top: 45, h: 35, tone: "bg-navy-950" },
    { d: 2, top: 20, h: 25, tone: "bg-public-success" },
    { d: 3, top: 5, h: 45, tone: "bg-brand" },
    { d: 4, top: 50, h: 30, tone: "bg-navy-950" },
  ];
  return (
    <div aria-hidden="true" className="grid h-16 grid-cols-5 gap-1.5">
      {[0, 1, 2, 3, 4].map((d) => (
        <div key={d} className="relative rounded-sm bg-public-panel">
          {events
            .filter((e) => e.d === d)
            .map((e) => (
              <span
                key={d}
                className={`absolute inset-x-0.5 rounded-sm opacity-80 ${e.tone}`}
                style={{ top: `${e.top}%`, height: `${e.h}%` }}
              />
            ))}
        </div>
      ))}
    </div>
  );
}

function MiniPill({
  children,
  tone,
}: {
  children: string;
  tone: "success" | "brand" | "navy";
}) {
  const tones = {
    success: "bg-public-success-panel text-public-success",
    brand: "bg-public-peach text-brand",
    navy: "bg-public-panel text-navy-950",
  };
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

const tiles: {
  icon: LucideIcon;
  title: string;
  line: string;
  visual: React.ReactNode;
  wide?: boolean;
}[] = [
  {
    icon: CalendarDays,
    title: "Calendar",
    line: "Appointments, jobs, tasks and inspections.",
    visual: <MiniWeek />,
    wide: true,
  },
  {
    icon: BarChart3,
    title: "Reports",
    line: "Project and team performance.",
    visual: <MiniBars />,
  },
  {
    icon: Receipt,
    title: "Invoices",
    line: "Bills, invoices and payments.",
    visual: (
      <div aria-hidden="true" className="flex flex-wrap gap-2">
        <MiniPill tone="success">Paid</MiniPill>
        <MiniPill tone="brand">Due</MiniPill>
        <MiniPill tone="navy">Draft</MiniPill>
      </div>
    ),
  },
  {
    icon: ClipboardList,
    title: "Work & purchase orders",
    line: "Materials, crews and completion certificates.",
    visual: (
      <div aria-hidden="true" className="space-y-1.5">
        {[
          "Shingles · 42 sq",
          "Underlayment · 12 rolls",
          "Drip edge · 220 ft",
        ].map((t, i) => (
          <div
            key={t}
            className="flex items-center gap-2 text-xs text-navy-900/75"
          >
            <span
              className={`size-3 rounded-sm ${i < 2 ? "bg-brand" : "ring-1 ring-navy-900/25"}`}
            />
            {t}
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: FilePen,
    title: "Change orders",
    line: "Sent and signed in minutes.",
    visual: (
      <div aria-hidden="true" className="flex items-center gap-2">
        <MiniPill tone="navy">+ $1,240</MiniPill>
        <MiniPill tone="success">Signed</MiniPill>
      </div>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Roles & permissions",
    line: "Everyone sees exactly what they should.",
    wide: true,
    visual: (
      <div aria-hidden="true" className="grid grid-cols-3 gap-2">
        {[
          ["Admin", true],
          ["Manager", true],
          ["Sales", false],
        ].map(([r, on]) => (
          <div
            key={r as string}
            className="flex items-center justify-between rounded-md bg-public-panel px-3 py-2 text-xs font-semibold text-navy-950"
          >
            {r}
            <span
              className={`flex h-4 w-7 items-center rounded-full p-0.5 ${on ? "justify-end bg-brand" : "bg-navy-900/20"}`}
            >
              <span className="size-3 rounded-full bg-white" />
            </span>
          </div>
        ))}
      </div>
    ),
  },
];

export function FeaturesMore() {
  return (
    <section
      id="more"
      aria-labelledby="more-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="more-heading">
          And everything <span className="text-brand">in between.</span>
        </SectionHeading>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map(({ icon: Icon, title, line, visual, wide }) => (
            <li
              key={title}
              className={`flex flex-col justify-between gap-6 rounded-lg bg-white p-6 shadow-resting ring-1 ring-navy-900/10 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-raised ${
                wide ? "lg:col-span-2" : ""
              }`}
            >
              {visual}
              <div>
                <div className="flex items-center gap-2">
                  <Icon aria-hidden className="size-4 text-brand" />
                  <h3 className="text-base font-extrabold text-navy-950">
                    {title}
                  </h3>
                </div>
                <p className="mt-1 text-sm text-navy-900/75">{line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

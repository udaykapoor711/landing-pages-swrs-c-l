"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Clock3, ScanSearch } from "lucide-react";
import RepairCompare from "@/components/home/RepairCompare";
import { prefersReducedMotion, useSectionReveal } from "@/components/home/use-home-motion";
import { cn } from "@/lib/utils";

const SIZES = "(min-width: 1152px) 368px, (min-width: 768px) 33vw, 100vw";

const inspectionPhoto = {
  src: "/ai-roof-before.png",
  alt: "A damaged concrete tile roof with slipped and broken tiles and a hole exposing the wooden battens.",
};

const finishedPhoto = {
  src: "/ai-roof-after.png",
  alt: "The same roof restored with neat, evenly laid grey concrete tiles.",
};

// Positions are percentages of the 620×520 photo frame.
const findings = [
  { label: "Slipped tiles", top: 28, left: 2, width: 31, height: 28 },
  { label: "Exposed battens", top: 38, left: 39, width: 31, height: 42 },
  { label: "Broken tiles", top: 68, left: 10, width: 26, height: 27 },
];

function StepTitle({ n, children }: { n: string; children: string }) {
  return (
    <h3 className="flex items-center gap-3 text-lg font-bold text-navy-950">
      <span className="grid size-7 shrink-0 place-items-center rounded-md bg-navy-950 text-sm text-white tabular-nums">
        {n}
      </span>
      {children}
    </h3>
  );
}

function Badge({ tone, children }: { tone: "dark" | "brand"; children: string }) {
  return (
    <span
      className={`absolute top-3 left-3 rounded-md px-2.5 py-1 text-xs font-bold ${
        tone === "dark" ? "bg-navy-950/85 text-white" : "bg-brand text-white"
      }`}
    >
      {children}
    </span>
  );
}

function SummaryVisual() {
  return (
    <div className="relative aspect-[31/26] overflow-hidden rounded-2xl bg-navy-950 shadow-resting">
      <Image
        src={inspectionPhoto.src}
        alt={inspectionPhoto.alt}
        fill
        sizes={SIZES}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <Badge tone="dark">Before</Badge>
      <div className="absolute inset-x-3 bottom-3 rounded-md bg-white/95 p-3 shadow-raised ring-1 ring-navy-900/10 backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="flex items-center gap-2">
          <Image
            src="/copilot-avatar.png"
            alt=""
            width={20}
            height={20}
            className="size-5 rounded-full"
          />
          <span className="text-xs font-bold text-navy-950">Roof Copilot</span>
          <span className="ml-auto flex items-center gap-1 text-xs text-navy-900/75">
            <Clock3 aria-hidden className="size-3" />
            Field photo
          </span>
        </div>
        <p className="mt-2 text-xs leading-snug text-navy-900">
          Several tiles have slipped or cracked. Battens are exposed
          mid-slope and need cover before the next rain.
        </p>
      </div>
    </div>
  );
}

function ScanVisual() {
  const [highlighted, setHighlighted] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setHighlighted((prev) => (prev + 1) % findings.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative aspect-[31/26] overflow-hidden rounded-2xl bg-navy-950 shadow-resting">
      <Image
        src={inspectionPhoto.src}
        alt="The same inspection photo with three damaged areas outlined and labeled by Roof Copilot."
        fill
        sizes={SIZES}
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-navy-950/25" />

      {/* Animated vertical scan sweep */}
      <div
        aria-hidden
        className="fx-scan pointer-events-none absolute inset-x-0 h-8 bg-linear-to-b from-transparent via-brand/35 to-brand/80 opacity-80"
      >
        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-white shadow-[0_0_12px_2px_rgb(243_112_33/90%)]" />
      </div>

      {findings.map((f, i) => {
        const isActive = i === highlighted;
        return (
          <div
            key={f.label}
            aria-hidden
            className={cn(
              "absolute rounded-sm border-2 transition-all duration-300",
              isActive
                ? "border-white bg-brand/25 shadow-[0_0_0_3px_rgb(243_112_33/45%)]"
                : "border-brand bg-brand/15",
            )}
            style={{
              top: `${f.top}%`,
              left: `${f.left}%`,
              width: `${f.width}%`,
              height: `${f.height}%`,
            }}
          >
            <span
              className={cn(
                "absolute -top-6 -left-0.5 rounded-sm px-2 py-1 text-xs leading-none font-bold whitespace-nowrap transition-colors duration-300",
                isActive ? "bg-navy-950 text-white" : "bg-brand text-white",
              )}
            >
              {i + 1} · {f.label}
            </span>
          </div>
        );
      })}
      <span className="absolute top-3 right-3 flex items-center gap-1 rounded-md bg-brand px-2.5 py-1 text-xs font-bold text-white shadow-resting">
        <ScanSearch aria-hidden className="size-3.5" />
        {findings.length} issues
      </span>
    </div>
  );
}

export default function HomeDamageScan() {
  const sectionRef = useRef<HTMLElement>(null);

  useSectionReveal(sectionRef, { stagger: 0.1, y: 26 });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="damage-scan-heading"
      className="section section--surface"
    >
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="damage-scan-heading" data-reveal className="section-title max-w-xl">
            Show homeowners the damage. Close the job on the spot.
          </h2>
          <p data-reveal className="section-lede max-w-xl">
            Snap one inspection photo. Roof Copilot writes it up, marks every
            problem, and shows the homeowner what their new roof will look
            like, before you leave the driveway.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-3 md:gap-6">
          <li
            data-reveal
            className="group rounded-2xl border border-navy-900/10 bg-white p-4 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-all duration-300 hover:-translate-y-1 hover:shadow-resting sm:p-5"
          >
            <SummaryVisual />
            <div className="mt-5">
              <StepTitle n="1">Upload a photo, get the rundown</StepTitle>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Add an inspection photo and Copilot explains what&apos;s on the
                roof in words a homeowner understands.
              </p>
            </div>
          </li>

          <li
            data-reveal
            className="group rounded-2xl border border-navy-900/10 bg-white p-4 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-all duration-300 hover:-translate-y-1 hover:shadow-resting sm:p-5"
          >
            <ScanVisual />
            <div className="mt-5">
              <StepTitle n="2">Each problem outlined and named</StepTitle>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Copilot boxes every issue it finds right on the photo, so
                nothing slips out of the estimate.
              </p>
            </div>
          </li>

          <li
            data-reveal
            className="group rounded-2xl border border-navy-900/10 bg-white p-4 shadow-[0_1px_3px_rgb(0_35_90/5%)] transition-all duration-300 hover:-translate-y-1 hover:shadow-resting sm:p-5"
          >
            <RepairCompare before={inspectionPhoto} after={finishedPhoto} sizes={SIZES} />
            <div className="mt-5">
              <StepTitle n="3">Let homeowners see the new roof</StepTitle>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Drag the handle, or use your arrow keys, to show the finished
                job before a single tile comes off.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

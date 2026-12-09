import Image from "next/image";
import { Clock3, ScanSearch } from "lucide-react";
import RepairCompare from "@/components/home/RepairCompare";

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
    <div className="relative aspect-[31/26] overflow-hidden rounded-2xl bg-navy-950">
      <Image
        src={inspectionPhoto.src}
        alt={inspectionPhoto.alt}
        fill
        sizes={SIZES}
        className="object-cover"
      />
      <Badge tone="dark">Before</Badge>
      <div className="absolute inset-x-3 bottom-3 rounded-md bg-white p-3 shadow-raised ring-1 ring-navy-900/10">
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
  return (
    <div className="relative aspect-[31/26] overflow-hidden rounded-2xl bg-navy-950">
      <Image
        src={inspectionPhoto.src}
        alt="The same inspection photo with three damaged areas outlined and labeled by Roof Copilot."
        fill
        sizes={SIZES}
        className="object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-navy-950/25" />
      {findings.map((f, i) => (
        <div
          key={f.label}
          aria-hidden
          className="absolute rounded-sm border-2 border-brand bg-brand/15"
          style={{
            top: `${f.top}%`,
            left: `${f.left}%`,
            width: `${f.width}%`,
            height: `${f.height}%`,
          }}
        >
          <span className="absolute -top-6 -left-0.5 rounded-sm bg-brand px-2 py-1 text-xs leading-none font-bold whitespace-nowrap text-white">
            {i + 1} · {f.label}
          </span>
        </div>
      ))}
      <span className="absolute top-3 right-3 flex items-center gap-1 rounded-md bg-brand px-2.5 py-1 text-xs font-bold text-white">
        <ScanSearch aria-hidden className="size-3.5" />
        {findings.length} issues
      </span>
    </div>
  );
}

export default function HomeDamageScan() {
  return (
    <section aria-labelledby="damage-scan-heading" className="section section--surface">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="damage-scan-heading" className="section-title max-w-xl">
            Show homeowners the damage. Close the job on the spot.
          </h2>
          <p className="section-lede max-w-xl">
            Snap one inspection photo. Roof Copilot writes it up, marks every
            problem, and shows the homeowner what their new roof will look
            like, before you leave the driveway.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <li>
            <SummaryVisual />
            <div className="mt-5">
              <StepTitle n="1">Upload a photo, get the rundown</StepTitle>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Add an inspection photo and Copilot explains what&apos;s on the
                roof in words a homeowner understands.
              </p>
            </div>
          </li>

          <li>
            <ScanVisual />
            <div className="mt-5">
              <StepTitle n="2">Each problem outlined and named</StepTitle>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Copilot boxes every issue it finds right on the photo, so
                nothing slips out of the estimate.
              </p>
            </div>
          </li>

          <li>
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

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

function StepLabel({ n, children }: { n: string; children: string }) {
  return (
    <p className="text-xs font-bold tracking-[0.16em] text-brand uppercase">
      Step {n} <span aria-hidden className="text-navy-900/60">·</span>{" "}
      <span className="text-navy-900/75">{children}</span>
    </p>
  );
}

function Badge({ tone, children }: { tone: "dark" | "brand"; children: string }) {
  return (
    <span
      className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase ${
        tone === "dark" ? "bg-navy-950/85 text-white" : "bg-brand text-navy-950"
      }`}
    >
      {children}
    </span>
  );
}

function SummaryVisual() {
  return (
    <div className="relative aspect-[31/26] overflow-hidden rounded-lg bg-navy-950">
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
    <div className="relative aspect-[31/26] overflow-hidden rounded-lg bg-navy-950">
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
          <span className="absolute -top-6 -left-0.5 rounded-sm bg-brand px-2 py-1 text-xs leading-none font-bold whitespace-nowrap text-navy-950">
            {i + 1} · {f.label}
          </span>
        </div>
      ))}
      <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-bold tracking-[0.12em] text-navy-950 uppercase">
        <ScanSearch aria-hidden className="size-3.5" />
        {findings.length} issues
      </span>
    </div>
  );
}

export default function HomeDamageScan() {
  return (
    <section
      aria-labelledby="damage-scan-heading"
      className="relative isolate bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="damage-scan-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
          >
            Spot the damage. <span className="text-brand">Show the fix.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-900/75 sm:text-lg">
            Start with one inspection photo. Roof Copilot writes it up, marks
            every problem, and shows the homeowner what their new roof will
            look like.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
          <li>
            <SummaryVisual />
            <div className="mt-5">
              <StepLabel n="01">Photo summary</StepLabel>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-navy-950">
                Upload a photo, get the rundown
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                Add an inspection photo and Copilot explains what&apos;s on the
                roof in words a homeowner understands.
              </p>
            </div>
          </li>

          <li>
            <ScanVisual />
            <div className="mt-5">
              <StepLabel n="02">Damage scan</StepLabel>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-navy-950">
                Each problem outlined and named
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
                Copilot boxes every issue it finds right on the photo, so
                nothing slips out of the estimate.
              </p>
            </div>
          </li>

          <li>
            <RepairCompare before={inspectionPhoto} after={finishedPhoto} sizes={SIZES} />
            <div className="mt-5">
              <StepLabel n="03">Repair preview</StepLabel>
              <h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-navy-950">
                Let homeowners see the new roof
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/75">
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

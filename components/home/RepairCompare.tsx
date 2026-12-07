"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

type Photo = { src: string; alt: string };

export default function RepairCompare({
  before,
  after,
  sizes,
}: {
  before: Photo;
  after: Photo;
  sizes: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div className="group relative aspect-[31/26] overflow-hidden rounded-lg bg-navy-950 select-none">
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-navy-950/85 px-3 py-1 text-xs font-bold tracking-[0.12em] text-white uppercase">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-brand px-3 py-1 text-xs font-bold tracking-[0.12em] text-navy-950 uppercase">
        AI preview
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-navy-950 shadow-raised ring-4 ring-white transition-transform group-has-[:focus-visible]:scale-110">
          <ChevronsLeftRight className="size-5" strokeWidth={2.5} />
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        Compare the roof before repair with the AI repair preview
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${pos}% before photo shown`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

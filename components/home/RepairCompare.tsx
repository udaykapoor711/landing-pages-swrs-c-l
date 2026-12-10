"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { prefersReducedMotion } from "@/components/home/use-home-motion";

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
  const touchedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const id = useId();

  // Gentle intro sweep on first scroll-into-view so visitors immediately notice the interactive handle.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || prefersReducedMotion()) return;

    let frame = 0;
    let played = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || played || touchedRef.current) return;
        played = true;
        observer.disconnect();

        const started = performance.now();
        const duration = 1350;

        const tick = (now: number) => {
          if (touchedRef.current) return;
          const t = Math.min(1, (now - started) / duration);
          // Smooth sine swing: 50 -> 74 -> 32 -> 50
          const offset = Math.sin(t * Math.PI * 2) * 22 * (1 - t * 0.35);
          setPos(Math.round(50 + offset));
          if (t < 1) {
            frame = requestAnimationFrame(tick);
          } else {
            setPos(50);
          }
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.45 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="group relative aspect-[31/26] overflow-hidden rounded-2xl bg-navy-950 select-none shadow-resting"
    >
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-navy-950/85 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-xs">
        Before
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-brand px-2.5 py-1 text-xs font-bold text-white">
        AI preview
      </span>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_10px_rgb(0_0_0/35%)]"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-raised ring-4 ring-white transition-transform duration-200 group-hover:scale-105 group-has-[:focus-visible]:scale-110">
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
        onChange={(e) => {
          touchedRef.current = true;
          setPos(Number(e.target.value));
        }}
        aria-valuetext={`${pos}% before photo shown`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

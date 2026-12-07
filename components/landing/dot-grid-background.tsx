"use client";

import { useEffect, useRef } from "react";

export function DotGridBackground({ interactive = true }: { interactive?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    const section = grid?.parentElement;
    if (!interactive || !grid || !section) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const { left, top } = section.getBoundingClientRect();
      grid.style.setProperty("--pointer-x", `${event.clientX - left}px`);
      grid.style.setProperty("--pointer-y", `${event.clientY - top}px`);
    };

    section.addEventListener("pointermove", move, { passive: true });
    return () => section.removeEventListener("pointermove", move);
  }, [interactive]);

  return <div ref={ref} aria-hidden className={`public-dot-grid pointer-events-none absolute inset-0 -z-10 ${interactive ? "public-dot-grid--interactive" : ""}`} />;
}

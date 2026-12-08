"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Steps a mockup through `count` states while it is on screen.
 * Pauses offscreen; with reduced motion it rests on the final state.
 */
export function useStepper<T extends HTMLElement = HTMLDivElement>(
  count: number,
  intervalMs: number,
) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reduced) return;
    const id = window.setTimeout(
      () => setStep((s) => (s + 1) % count),
      intervalMs,
    );
    return () => window.clearTimeout(id);
  }, [inView, reduced, step, count, intervalMs]);

  return { ref, step: reduced ? count - 1 : step, inView, reduced };
}

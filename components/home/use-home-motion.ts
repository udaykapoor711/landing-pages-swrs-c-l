"use client";

import type { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Staggers `[data-reveal]` descendants into view once when the section scrolls
 * into the viewport. Leaves elements visible when reduced motion is enabled.
 */
export function useSectionReveal(
  scope: RefObject<HTMLElement | null>,
  options?: { stagger?: number; y?: number; duration?: number; start?: string },
) {
  const stagger = options?.stagger ?? 0.08;
  const y = options?.y ?? 24;
  const duration = options?.duration ?? 0.65;
  const start = options?.start ?? "top 85%";

  useGSAP(
    () => {
      const root = scope.current;
      if (!root || prefersReducedMotion()) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
      if (!items.length) return;

      gsap.from(items, {
        y,
        opacity: 0,
        duration,
        stagger,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: root,
          start,
          once: true,
        },
      });
    },
    { scope },
  );
}

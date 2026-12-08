"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide, direction-aware text reveal.
 *
 * Scrolling down: text rises in from below and drifts up and out as it leaves the top.
 * Scrolling up:   text drops in from above and sinks out as it leaves the bottom.
 *
 * Opt a subtree out with `data-no-reveal`. Elements that already run their own CSS
 * animation (e.g. the hero entrance), decorative `aria-hidden` mockups and hidden
 * content are skipped automatically.
 */

const ROOTS = "main, footer";
const TEXT = "h1, h2, h3, h4, h5, h6, p, li, blockquote, dt, dd, figcaption";
const SKIP = "h2, [data-no-reveal], [aria-hidden='true'], nav, button, a[role='button']";
const OFFSET = 36;

function hasOwnMotion(el: Element, root: Element) {
  for (let node: Element | null = el; node && node !== root.parentElement; node = node.parentElement) {
    const style = getComputedStyle(node);
    if (style.animationName && style.animationName !== "none") return true;
  }
  const { transitionProperty, transitionDuration } = getComputedStyle(el);
  const moving = /\b(all|transform|opacity|translate)\b/.test(transitionProperty);
  return moving && transitionDuration.split(",").some((d) => parseFloat(d) > 0);
}

function collectTargets() {
  const targets: HTMLElement[] = [];
  document.querySelectorAll<HTMLElement>(ROOTS).forEach((root) => {
    root.querySelectorAll<HTMLElement>(TEXT).forEach((el) => {
      if (el.closest(SKIP)) return;
      if (!el.textContent?.trim()) return;
      if (el.querySelector(TEXT)) return; // animate the innermost text block only
      if (el.getClientRects().length === 0) return; // hidden / inactive route
      if (hasOwnMotion(el, root)) return;
      targets.push(el);
    });
  });
  return targets;
}

export function ScrollTextReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;
    let refreshTimer: number | undefined;
    let frame = 0;

    // Wait two frames so the new route has painted and scroll has been restored.
    frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        ctx = gsap.context(() => {
          const targets = collectTargets();
          if (!targets.length) return;

          // Text already on screen stays put; everything else waits below.
          const below = targets.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
          gsap.set(below, { opacity: 0, y: OFFSET });

          const show = (els: Element[]) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              stagger: 0.08,
              overwrite: true,
            });

          const hide = (els: Element[], y: number) =>
            gsap.to(els, {
              opacity: 0,
              y,
              duration: 0.5,
              ease: "power2.in",
              stagger: 0.04,
              overwrite: true,
            });

          ScrollTrigger.batch(targets, {
            start: "top 92%",
            end: "bottom 8%",
            onEnter: show, // scrolling down, coming from below
            onEnterBack: show, // scrolling up, coming from above
            onLeave: (els) => hide(els, -OFFSET), // scrolled past: exit upward
            onLeaveBack: (els) => hide(els, OFFSET), // scrolled back up: exit downward
          });
        });

        ScrollTrigger.refresh();
      });
    });

    // Accordions, tabs and late images change page height; keep trigger positions honest.
    const observer = new ResizeObserver(() => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(refreshTimer);
      observer.disconnect();
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}

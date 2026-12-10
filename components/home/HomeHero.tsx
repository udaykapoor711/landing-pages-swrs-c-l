"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { HeroCrmWindow } from "@/components/home/HeroCrmWindow";
import { formatPrice, plans } from "@/components/landing/pricing-data";
import { prefersReducedMotion } from "@/components/home/use-home-motion";
import { site } from "@/lib/site";

gsap.registerPlugin(useGSAP);

const trust = [
  "14-day free trial",
  "No setup fees",
  `Plans from ${formatPrice(plans.individual.price)}/month`,
];

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root || prefersReducedMotion()) return;

      const copyItems = gsap.utils.toArray<HTMLElement>("[data-hero-copy]", root);
      const windowFrame = root.querySelector<HTMLElement>("[data-hero-window]");

      const playEntrance = () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          copyItems,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
        );
        if (windowFrame) {
          tl.fromTo(
            windowFrame,
            { y: 32, scale: 0.975, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.85,
              clearProps: "transform,opacity",
            },
            "-=0.4",
          );
        }
      };

      const loader = document.querySelector<HTMLElement>(".page-loader");
      if (!loader || loader.dataset.phase === "exiting") {
        playEntrance();
        return;
      }

      gsap.set(windowFrame ? [...copyItems, windowFrame] : copyItems, { opacity: 0 });
      let played = false;
      const runOnce = () => {
        if (played) return;
        played = true;
        playEntrance();
      };
      const observer = new MutationObserver(() => {
        if (!document.contains(loader) || loader.dataset.phase === "exiting") {
          observer.disconnect();
          runOnce();
        }
      });
      observer.observe(loader, { attributes: true, attributeFilter: ["data-phase"] });
      const fallback = window.setTimeout(() => {
        observer.disconnect();
        runOnce();
      }, 2300);

      return () => {
        observer.disconnect();
        window.clearTimeout(fallback);
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="relative overflow-x-clip border-b border-navy-900/8 bg-white pt-28 pb-16 md:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* Subtle architectural background grid + soft horizon tint like Twenty */}
      <div
        aria-hidden="true"
        className="bg-dots pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[520px] w-[1080px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(243_112_33/10%)_0%,rgb(0_35_90/5%)_45%,transparent_72%)] blur-2xl"
      />

      <div className="container-x relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <h1
            id="hero-title"
            data-hero-copy
            className="max-w-[16ch] text-[42px] leading-[1.02] font-bold tracking-[-0.04em] text-balance text-navy-950 sm:text-[58px] lg:text-[72px]"
          >
            Win more roofs with the{" "}
            <span className="relative inline-block bg-linear-to-r from-brand via-[#F0567A] to-[#7C5CFF] bg-clip-text pr-1 text-transparent">
              AI-powered
              <Sparkles
                aria-hidden="true"
                className="absolute -top-2 -right-4 size-5 fill-[#7C5CFF] text-[#7C5CFF] sm:-top-3 sm:-right-5 sm:size-6"
              />
            </span>{" "}
            roofing CRM.
          </h1>

          <p
            data-hero-copy
            className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg"
          >
            Keep leads, inspections, insurance scopes, scheduling, and invoices
            moving together in one fast workspace — from the first call to the
            final walkthrough.
          </p>

          <div
            data-hero-copy
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              className="group button button--primary button--lg shadow-raised transition-transform duration-200 hover:-translate-y-0.5"
              href={site.registerUrl}
            >
              Start free trial
              <ArrowRight
                aria-hidden="true"
                className="button__icon transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
            <Link
              className="button button--secondary button--lg transition-transform duration-200 hover:-translate-y-0.5"
              href="/features"
            >
              See how it works
            </Link>
          </div>

          <ul
            data-hero-copy
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--color-text-muted)] sm:text-sm"
          >
            {trust.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check
                  aria-hidden="true"
                  className="size-4 text-public-success"
                  strokeWidth={2.5}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div data-hero-window className="mt-12 lg:mt-14">
          <HeroCrmWindow />
        </div>
      </div>
    </section>
  );
}

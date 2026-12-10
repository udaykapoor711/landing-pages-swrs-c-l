"use client";

import { useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/lib/site";
import {
  ANNUAL_MONTHLY_DISCOUNT,
  EXTRA_USER_PRICE,
  MONTHS_PER_YEAR,
  formatPrice,
  getMonthlyPrice,
  plans,
  type Billing,
  type PlanKey,
} from "@/components/landing/pricing-data";
import { useSectionReveal } from "@/components/home/use-home-motion";
import { cn } from "@/lib/utils";

const billingOptions: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Annual" },
];

export default function HomePricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const [billing, setBilling] = useState<Billing>("monthly");
  const yearly = billing === "yearly";

  useSectionReveal(sectionRef, { stagger: 0.08, y: 24 });

  return (
    <section
      ref={sectionRef}
      id="plans"
      aria-labelledby="plans-heading"
      className="section section--surface scroll-mt-20"
    >
      <div className="container-x">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-col items-center text-center">
            <h2 id="plans-heading" data-reveal className="section-title">
              Simple pricing for every roofing business
            </h2>
            <p data-reveal className="section-lede mt-4 max-w-xl">
              One flat price, no setup fees. Start solo or bring your whole team.
            </p>

            <div
              data-reveal
              role="group"
              aria-label="Billing frequency"
              className="relative mt-8 inline-grid grid-cols-2 rounded-full bg-white p-1 shadow-resting ring-1 ring-[var(--color-border)]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-navy-950 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  yearly ? "translate-x-full" : "translate-x-0",
                )}
              />
              {billingOptions.map(({ value, label }) => {
                const selected = billing === value;
                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setBilling(value)}
                    aria-pressed={selected}
                    className={cn(
                      "relative z-10 flex min-h-11 items-center justify-center rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950",
                      selected ? "text-white" : "text-navy-900/75 hover:text-navy-950",
                    )}
                  >
                    {label}
                    {value === "yearly" && (
                      <span
                        className={cn(
                          "ml-2 rounded px-1.5 py-0.5 text-xs font-bold transition-colors",
                          selected
                            ? "bg-brand text-white"
                            : "bg-public-success-panel text-public-success",
                        )}
                      >
                        Save {formatPrice(ANNUAL_MONTHLY_DISCOUNT * MONTHS_PER_YEAR)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {(Object.keys(plans) as PlanKey[]).map((key) => {
              const plan = plans[key];
              const monthlyPrice = getMonthlyPrice(key, billing);
              const featured = key === "team";
              return (
                <article
                  key={key}
                  data-reveal
                  className={cn(
                    "flex flex-col rounded-[var(--round-xl)] border bg-white p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8",
                    featured
                      ? "border-brand shadow-raised ring-1 ring-brand"
                      : "border-[var(--color-border)] hover:border-navy-900/25 hover:shadow-resting",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-extrabold text-navy-950">{plan.name}</h3>
                    {plan.badge && (
                      <span className="rounded-md bg-brand/10 px-2 py-1 text-xs leading-none font-bold text-brand-ink">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-navy-900/75">{plan.description}</p>

                  <p className="mt-6 flex items-baseline gap-2 text-navy-950" aria-live="polite">
                    <span
                      key={`${key}-${monthlyPrice}`}
                      className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1 motion-safe:duration-200"
                    >
                      {formatPrice(monthlyPrice)}
                    </span>
                    <span className="text-sm text-navy-900/75">/ month</span>
                  </p>
                  <p className="mt-1 text-sm text-navy-900/75">
                    {yearly
                      ? `${formatPrice(monthlyPrice * MONTHS_PER_YEAR)} billed annually`
                      : "Billed monthly"}
                  </p>

                  <ul className="mt-6 mb-8 grid gap-3 border-t border-navy-900/10 pt-6 text-sm text-navy-900/80">
                    {[plan.seats, ...plan.features].map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-public-success"
                          strokeWidth={2.5}
                        />
                        {feature}
                      </li>
                    ))}
                    {key === "team" && (
                      <li className="flex items-start gap-2">
                        <Check
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-public-success"
                          strokeWidth={2.5}
                        />
                        Extra users {formatPrice(EXTRA_USER_PRICE)}/user/month
                      </li>
                    )}
                  </ul>

                  <a
                    href={site.registerUrl}
                    className={cn(
                      "group button mt-auto w-full transition-transform duration-200 hover:-translate-y-0.5",
                      featured ? "button--primary" : "button--secondary",
                    )}
                  >
                    Get started{" "}
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

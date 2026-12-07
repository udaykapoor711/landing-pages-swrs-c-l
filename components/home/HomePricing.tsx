"use client"

import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { site } from "@/lib/site"
import { DotGridBackground } from "@/components/landing/dot-grid-background"
import {
  ANNUAL_MONTHLY_DISCOUNT,
  EXTRA_USER_PRICE,
  MONTHS_PER_YEAR,
  formatPrice,
  getMonthlyPrice,
  plans,
  type Billing,
  type PlanKey,
} from "@/components/landing/pricing-data"

const billingOptions: { value: Billing; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Annual" },
]

export default function HomePricing() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const yearly = billing === "yearly"

  return (
    <section id="plans" aria-labelledby="plans-heading" className="relative isolate scroll-mt-28 bg-white px-4 py-16 sm:px-8 sm:py-24">
      <DotGridBackground />
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <h2 id="plans-heading" className="text-3xl font-extrabold tracking-[-0.04em] text-navy-950 sm:text-5xl">
            Simple pricing for every roofing business
          </h2>
          <p className="mt-4 max-w-xl text-base text-navy-900/80">
            One flat price, no setup fees. Start solo or bring your whole crew.
          </p>

          <div role="group" aria-label="Billing frequency" className="mt-8 inline-flex rounded-full bg-white p-1 shadow-resting ring-1 ring-navy-900/10">
            {billingOptions.map(({ value, label }) => (
              <button
                key={value}
                type="button"
                onClick={() => setBilling(value)}
                aria-pressed={billing === value}
                className={`min-h-11 rounded-full px-6 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 ${billing === value ? "bg-brand text-navy-950" : "text-navy-900/80 hover:text-navy-950"}`}
              >
                {label}
                {value === "yearly" && (
                  <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${billing === value ? "bg-navy-950/10" : "bg-brand/15 text-navy-950"}`}>
                    Save {formatPrice(ANNUAL_MONTHLY_DISCOUNT * MONTHS_PER_YEAR)}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {(Object.keys(plans) as PlanKey[]).map((key) => {
            const plan = plans[key]
            const monthlyPrice = getMonthlyPrice(key, billing)
            const featured = key === "team"
            return (
              <article
                key={key}
                className={`flex flex-col rounded-lg border-2 bg-white p-6 sm:p-8 ${featured ? "border-brand shadow-raised" : "border-navy-900/10"}`}
              >
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold text-navy-950">{plan.name}</h3>
                  {plan.badge && (
                    <span className="rounded-full bg-navy-950 px-2 py-1 text-xs leading-none font-bold tracking-wide text-white uppercase">{plan.badge}</span>
                  )}
                </div>
                <p className="mt-1 text-sm text-navy-900/75">{plan.description}</p>

                <p className="mt-6 flex items-baseline gap-2 text-navy-950" aria-live="polite">
                  <span className="text-5xl font-extrabold tracking-[-0.04em] tabular-nums">{formatPrice(monthlyPrice)}</span>
                  <span className="text-sm text-navy-900/75">/ month</span>
                </p>
                <p className="mt-1 text-sm text-navy-900/75">
                  {yearly ? `${formatPrice(monthlyPrice * MONTHS_PER_YEAR)} billed annually` : "Billed monthly"}
                </p>

                <ul className="mt-6 mb-8 grid gap-3 border-t border-navy-900/10 pt-6 text-sm text-navy-900/80">
                  {[plan.seats, ...plan.features].map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-public-success" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                  {key === "team" && (
                    <li className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-public-success" strokeWidth={2.5} />
                      Extra users {formatPrice(EXTRA_USER_PRICE)}/user/month
                    </li>
                  )}
                </ul>

                <a
                  href={site.registerUrl}
                  className={`group button button--sm mt-auto w-full ${featured ? "button--primary" : "button--secondary"}`}
                >
                  Get started <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

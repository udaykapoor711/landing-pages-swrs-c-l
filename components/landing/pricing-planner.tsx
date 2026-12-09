"use client"

import { useState } from "react"
import { ArrowRight, Check, Minus, Plus } from "lucide-react"
import { site } from "@/lib/site"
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

const MAX_USERS = 50

export function PricingPlanner() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const [planKey, setPlanKey] = useState<PlanKey>("team")
  const [teamUsers, setTeamUsers] = useState<number>(plans.team.includedUsers)

  const plan = plans[planKey]
  const yearly = billing === "yearly"
  const months = yearly ? MONTHS_PER_YEAR : 1
  const users = planKey === "team" ? teamUsers : plan.includedUsers
  const extraUsers = Math.max(0, users - plan.includedUsers)
  const base = getMonthlyPrice(planKey, billing) * months
  const extras = extraUsers * EXTRA_USER_PRICE * months
  const total = base + extras

  return (
    <section id="plans" aria-labelledby="plans-heading" className="section scroll-mt-20 bg-white">
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <h2 id="plans-heading" className="section-title">Choose your plan</h2>
          <div role="group" aria-label="Billing frequency" className="mt-6 inline-flex rounded-full bg-[var(--color-surface)] p-1 ring-1 ring-[var(--color-border)]">
            {(["monthly", "yearly"] as const).map((frequency) => (
              <button
                key={frequency}
                type="button"
                onClick={() => setBilling(frequency)}
                aria-pressed={billing === frequency}
                className={`rounded-full min-h-11 px-5 py-2 text-sm font-semibold capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${billing === frequency ? "bg-navy-950 text-white" : "text-navy-900/75 hover:text-navy-950"}`}
              >
                {frequency}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-navy-900/80">
            Save {formatPrice(ANNUAL_MONTHLY_DISCOUNT * MONTHS_PER_YEAR)} per year on either base plan with yearly billing.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          {/* Plan cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            {(Object.keys(plans) as PlanKey[]).map((key) => {
              const item = plans[key]
              const monthlyPrice = getMonthlyPrice(key, billing)
              const active = key === planKey
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPlanKey(key)}
                  aria-pressed={active}
                  className={`group relative flex h-full flex-col rounded-[var(--round-xl)] border-2 bg-white p-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-8 ${active ? "border-brand" : "border-[var(--color-border)] hover:border-navy-900/40"}`}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2">
                      <span className="text-xl font-extrabold text-navy-950">{item.name}</span>
                      {item.badge && <span className="rounded-full bg-brand/10 px-2.5 py-1 text-xs leading-none font-bold text-brand-ink">{item.badge}</span>}
                    </span>
                    <span aria-hidden className={`grid size-6 place-items-center rounded-full transition-colors ${active ? "bg-brand text-white" : "border-2 border-navy-900/20 group-hover:border-brand/50"}`}>{active && <Check className="size-4" strokeWidth={3} />}</span>
                  </span>
                  <span className="mt-1 text-sm text-navy-900/75">{item.description}</span>
                  <span className="mt-6 flex items-baseline gap-2 text-navy-950">
                    <span className="text-5xl font-extrabold tracking-[-0.04em]">{formatPrice(monthlyPrice)}</span>
                    <span className="text-sm text-navy-900/75">/ month</span>
                  </span>
                  <span className="mt-1 h-5 text-sm text-navy-900/75">{yearly ? `${formatPrice(monthlyPrice * months)} billed yearly` : "Billed monthly"}</span>
                  <span className="my-6 block border-t border-navy-900/8" />
                  <span className="grid flex-1 content-start gap-3 text-sm text-navy-900/75">
                    {[item.seats, ...item.features].map((feature) => (
                      <span key={feature} className="flex items-start gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-public-success" strokeWidth={2.5} />{feature}</span>
                    ))}
                  </span>
                  <span
                    className={`mt-8 flex min-h-11 items-center justify-center rounded-full text-sm font-semibold transition-colors ${active ? "bg-navy-950 text-white" : "bg-[var(--color-surface)] text-navy-950 group-hover:bg-navy-900/10"}`}
                  >
                    {active ? "Selected" : `Choose ${item.name}`}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Live summary */}
          <aside aria-labelledby="plan-summary" className="flex flex-col rounded-[var(--round-xl)] bg-navy-950 p-6 text-white sm:p-8">
            <h3 id="plan-summary" className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-semibold text-white/70">Your plan</span>
              <span className="text-2xl font-extrabold">{plan.name}</span>
            </h3>

            <div className="mt-6 rounded-lg bg-white/6 p-4 ring-1 ring-white/10">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold">Users</p>
                  <p className="mt-0.5 text-xs text-white/75">{planKey === "team" ? `${plan.includedUsers} included, then ${formatPrice(EXTRA_USER_PRICE)}/mo each` : "Single user"}</p>
                </div>
                {planKey === "team" ? (
                  <div className="flex shrink-0 items-center gap-1 rounded-lg bg-white/10 p-1">
                    <button type="button" aria-label="Remove a user" disabled={teamUsers <= plan.includedUsers} onClick={() => setTeamUsers((count) => Math.max(plan.includedUsers, count - 1))} className="grid size-11 place-items-center rounded-md transition-colors enabled:hover:bg-white/15 disabled:opacity-35"><Minus aria-hidden className="size-4" /></button>
                    <span className="w-6 text-center text-base font-bold tabular-nums">{teamUsers}</span>
                    <button type="button" aria-label="Add a user" disabled={teamUsers >= MAX_USERS} onClick={() => setTeamUsers((count) => Math.min(MAX_USERS, count + 1))} className="grid size-11 place-items-center rounded-md transition-colors enabled:hover:bg-white/15 disabled:opacity-35"><Plus aria-hidden className="size-4" /></button>
                  </div>
                ) : (
                  <button type="button" onClick={() => setPlanKey("team")} className="shrink-0 min-h-11 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold transition hover:bg-white/20">Need a team?</button>
                )}
              </div>
            </div>

            <dl aria-live="polite" aria-atomic="true" className="mt-auto space-y-3 pt-8 text-sm">
              <div className="flex justify-between text-white/70"><dt>{plan.name}</dt><dd className="tabular-nums">{formatPrice(base)}</dd></div>
              {extraUsers > 0 && <div className="flex justify-between text-white/70"><dt>{extraUsers} extra {extraUsers === 1 ? "user" : "users"}</dt><dd className="tabular-nums">{formatPrice(extras)}</dd></div>}
              <div className="flex items-end justify-between border-t border-white/10 pt-4">
                <dt className="text-white/70">Total</dt>
                <dd className="text-right"><span className="text-4xl font-extrabold tracking-tight tabular-nums">{formatPrice(total)}</span><span className="ml-1 text-sm text-white/75">/ {yearly ? "year" : "month"}</span></dd>
              </div>
            </dl>

            <a href={site.registerUrl} className="group button button--primary mt-6 w-full">
              Start free trial <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <ul className="mt-4 space-y-2 text-xs text-white/75">
              <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-white/60" /> Secure checkout. Review before you pay.</li>
              <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-white/60" /> Change plans or seats from billing settings.</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

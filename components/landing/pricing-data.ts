export type PlanKey = "individual" | "team"
export type Billing = "monthly" | "yearly"

export const EXTRA_USER_PRICE = 49
export const ANNUAL_MONTHLY_DISCOUNT = 10
export const MONTHS_PER_YEAR = 12

export const plans = {
  individual: {
    name: "Individual",
    price: 79,
    includedUsers: 1,
    seats: "1 user included",
    description: "The essentials for an owner-operator.",
    badge: null,
    features: ["Roofing CRM and lead tracking", "Projects, jobs, and scheduling", "Proposals and customer records"],
  },
  team: {
    name: "Team",
    price: 149,
    includedUsers: 3,
    seats: "3 users included",
    description: "Shared tools for a growing crew.",
    badge: "For crews",
    features: ["Everything in Individual", "Role-based team access", "Shared schedules and customer records"],
  },
} as const

export function getMonthlyPrice(plan: PlanKey, billing: Billing) {
  return plans[plan].price - (billing === "yearly" ? ANNUAL_MONTHLY_DISCOUNT : 0)
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`
}

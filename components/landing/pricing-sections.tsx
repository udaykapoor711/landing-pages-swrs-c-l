import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Minus,
} from "lucide-react";
import {
  EXTRA_USER_PRICE,
  MONTHS_PER_YEAR,
  formatPrice,
  getMonthlyPrice,
  plans,
} from "@/components/landing/pricing-data";

/* ------------------------------------------------------------------ */
/* How billing works                                                  */
/* ------------------------------------------------------------------ */

const steps: { title: string; body: string }[] = [
  {
    title: "Pick a plan",
    body: "Monthly or yearly. Review everything before checkout.",
  },
  {
    title: "Add your team",
    body: `Extra users are $${EXTRA_USER_PRICE} each per month on Team.`,
  },
  {
    title: "Adjust anytime",
    body: "Change plans, add or release seats, or cancel in settings.",
  },
];

export function PricingSteps() {
  return (
    <section className="section bg-white" aria-labelledby="billing-heading">
      <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative h-72 overflow-hidden rounded-[var(--round-xl)] sm:h-96 lg:h-[520px]">
          <Image
            src="/brand/pexels-rstephens-33404248.jpg"
            alt="A roofer nailing asphalt shingles onto a roof."
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_40%]"
          />
        </div>

        <div>
          <h2 id="billing-heading" className="section-title max-w-[14ch]">
            Billing that stays out of your way.
          </h2>
          <p className="section-lede mt-4 max-w-md">
            No setup fees. You see the full price before checkout, and you
            can change it whenever your team does.
          </p>
          <dl className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {steps.map(({ title, body }) => (
              <div key={title} className="grid gap-1 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-bold text-navy-950">{title}</dt>
                <dd className="text-navy-900/75">{body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Compare plans                                                      */
/* ------------------------------------------------------------------ */

type Cell = boolean | string;

const rows: { label: string; individual: Cell; team: Cell }[] = [
  {
    label: "Monthly price",
    individual: formatPrice(getMonthlyPrice("individual", "monthly")),
    team: formatPrice(getMonthlyPrice("team", "monthly")),
  },
  {
    label: "Yearly price",
    individual: formatPrice(
      getMonthlyPrice("individual", "yearly") * MONTHS_PER_YEAR,
    ),
    team: formatPrice(getMonthlyPrice("team", "yearly") * MONTHS_PER_YEAR),
  },
  {
    label: "Users included",
    individual: String(plans.individual.includedUsers),
    team: String(plans.team.includedUsers),
  },
  {
    label: "Additional users",
    individual: false,
    team: `$${EXTRA_USER_PRICE} / user / mo`,
  },
  { label: "Roofing CRM and lead tracking", individual: true, team: true },
  { label: "Projects, jobs, and scheduling", individual: true, team: true },
  { label: "Proposals and customer records", individual: true, team: true },
  { label: "Role-based team access", individual: false, team: true },
  {
    label: "Shared schedules and customer records",
    individual: false,
    team: true,
  },
];

function Value({ value }: { value: Cell }) {
  if (value === true)
    return (
      <span className="inline-grid size-6 place-items-center rounded-full bg-public-success-panel text-public-success">
        <span className="sr-only">Included</span>
        <Check aria-hidden className="size-3.5" strokeWidth={3} />
      </span>
    );
  if (value === false)
    return (
      <>
        <span className="sr-only">Not included</span>
        <Minus aria-hidden className="inline size-4 text-navy-900/55" />
      </>
    );
  return <span className="font-semibold text-navy-950">{value}</span>;
}

export function PricingCompare() {
  return (
    <section className="section bg-white">
      <div className="container-x">
      <div className="mx-auto max-w-4xl">
        <h2
          id="compare-plans"
          className="section-title"
        >
          Compare plans
        </h2>
        <div
          role="region"
          aria-labelledby="compare-plans"
          tabIndex={0}
          className="relative mt-8 overflow-x-auto rounded-[var(--round-xl)] border border-[var(--color-border)]"
        >
          <table className="w-full min-w-[520px] bg-white text-sm">
            <thead>
              <tr className="bg-public-panel text-left">
                <th
                  scope="col"
                  className="px-5 py-4 font-semibold text-navy-900/75 sm:px-7"
                >
                  Features
                </th>
                <th
                  scope="col"
                  className="w-[24%] px-4 py-4 text-center font-extrabold text-navy-950"
                >
                  {plans.individual.name}
                </th>
                <th
                  scope="col"
                  className="w-[24%] bg-navy-950 px-4 py-4 text-center font-extrabold text-white"
                >
                  {plans.team.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ label, individual, team }) => (
                <tr key={label} className="border-t border-navy-900/6">
                  <th
                    scope="row"
                    className="px-5 py-4 text-left font-medium text-navy-900/75 sm:px-7"
                  >
                    {label}
                  </th>
                  <td className="px-4 py-4 text-center">
                    <Value value={individual} />
                  </td>
                  <td className="bg-[#fff7f1] px-4 py-4 text-center">
                    <Value value={team} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Pricing FAQ                                                        */
/* ------------------------------------------------------------------ */

const faqs = [
  {
    q: "Can I switch between monthly and yearly billing?",
    a: "Yes. Pick monthly or yearly when you check out, and change your plan later from billing settings.",
  },
  {
    q: "How do additional users work?",
    a: `The Team plan includes 3 users. Each additional user is $${EXTRA_USER_PRICE} per month, and you can add or release seats as your team changes.`,
  },
  {
    q: "Can I upgrade from Individual to Team?",
    a: "Yes. Change your plan from billing settings whenever you're ready to bring your team in.",
  },
  {
    q: "Can I cancel?",
    a: "Yes. You can cancel from billing settings, and resume later if you change your mind.",
  },
  {
    q: "Will I see the total before paying?",
    a: "Yes. You review your plan, seats, and billing details before checkout.",
  },
];

export function PricingFaq() {
  const half = Math.ceil(faqs.length / 2);
  const columns = [faqs.slice(0, half), faqs.slice(half)];

  return (
    <section className="section section--surface" aria-labelledby="pricing-faq-heading">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="pricing-faq-heading" className="section-title">
            Pricing questions
          </h2>
          <p className="section-lede max-w-md">
            Still unsure which plan fits?{" "}
            <Link
              href="/contact"
              className="font-semibold text-navy-950 underline decoration-brand decoration-2 underline-offset-4"
            >
              Talk to us
            </Link>
            .
          </p>
        </div>

        {/* Two independent columns (first half, second half): order holds
            when stacked on mobile, and an open answer leaves no gap beside it. */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {columns.map((column, col) => (
            <div key={col} className="flex flex-col gap-4">
              {column.map(({ q, a }, row) => (
                <details
                  key={q}
                  name="pricing-faq"
                  open={col === 0 && row === 0}
                  className="group rounded-[var(--round-lg)] border border-[var(--color-border)] bg-white transition-colors open:border-navy-900/20"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-base font-bold text-navy-950 hover:text-brand-ink [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown
                      aria-hidden
                      className="size-5 shrink-0 text-navy-900/60 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="px-6 pb-6 text-base leading-relaxed text-[var(--color-text-muted)]">
                    {a}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

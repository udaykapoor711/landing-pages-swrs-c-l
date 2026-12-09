import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/landing/page-hero";
import { publicMetadata } from "@/lib/public-metadata";
import { site } from "@/lib/site";

export const metadata = publicMetadata(
  "About us",
  "Why we built RoofX: one place for roofing companies to run every job, from the first call to the final invoice.",
  "/about",
);

const beliefs = [
  {
    title: "Built for the roof, not the boardroom",
    body: "Every workflow starts from what actually happens on a job site: the knock, the inspection, the claim, the install, and the final walk-through.",
  },
  {
    title: "One job, one record",
    body: "Photos, scopes, proposals, change orders, and invoices belong to the job. Nobody should have to search three apps and a text thread to find them.",
  },
  {
    title: "Everyone sees what they need",
    body: "Owners see the whole business. Office staff run the schedule. Subcontractors get their own portal, and homeowners follow along from a link.",
  },
  {
    title: "Pricing you can explain in one line",
    body: "One flat monthly price per plan. No setup fees, and you can change plans from settings whenever you like.",
  },
];

const audiences = [
  {
    title: "Owner-operators",
    body: "Run leads, inspections, proposals, and invoices yourself without a back office.",
  },
  {
    title: "Growing teams",
    body: "Add sales reps, project managers, and subcontractors as the work comes in.",
  },
  {
    title: "Insurance restoration teams",
    body: "Turn carrier scopes into proposals and keep every supplement tied to the claim.",
  },
];

export default function AboutPage() {
  return (
    <main className="public-page flex-1 bg-white">
      <PageHero
        title={
          <>
            Built for the people who <span className="text-brand-strong">keep a roof over our heads.</span>
          </>
        }
        description="Roofing companies were running big jobs on sticky notes, spreadsheets, and group texts. We built RoofX so every lead, job, and dollar lives in one place."
        actions={
          <>
            <a href={site.registerUrl} className="button button--primary button--lg">
              Start free trial
              <ArrowRight aria-hidden="true" className="button__icon" />
            </a>
            <Link href="/contact" className="button button--secondary button--lg">
              Talk to us
            </Link>
          </>
        }
        image={{
          src: "/brand/crew-brick-house-roof.jpg",
          alt: "A roofing team working on the roof of a brick house.",
          position: "object-[50%_40%]",
        }}
      />

      {/* Why we exist */}
      <section aria-labelledby="about-why" className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <h2
            id="about-why"
            className="text-2xl leading-[1.25] font-semibold tracking-[-0.025em] text-balance text-navy-950/55 md:text-[40px] md:leading-[1.15]"
          >
            Roofing is hard enough.{" "}
            <span className="text-navy-950">The software shouldn&apos;t be.</span>
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-[var(--color-text-muted)] md:text-lg">
            <p>
              A single roof passes through a lot of hands: the rep who knocks
              the door, the inspector on the ladder, the office running the
              insurance claim, the installers, the supplier, and the homeowner
              waiting to sign.
            </p>
            <p>
              When each of them works in a different tool, details get lost,
              work gets done twice, and follow-ups slip. RoofX connects those
              handoffs so the whole company works from the same job.
            </p>
          </div>
        </div>

      </section>

      {/* What we believe */}
      <section aria-labelledby="about-beliefs" className="section bg-dots-dark bg-navy-950 text-white">
        <div className="container-x">
          <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
            <h2 id="about-beliefs" className="section-title max-w-xl !text-white">
              How we build <span className="text-brand-strong">RoofX.</span>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              Four rules we come back to every time we add something new.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
            {beliefs.map(({ title, body }, i) => (
              <li
                key={title}
                className="rounded-[var(--round-xl)] bg-navy-900 p-6 ring-1 ring-white/10 sm:p-8"
              >
                <span className="text-lg font-semibold text-brand tabular-nums">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em]">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="about-who" className="section bg-white">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="grid h-[420px] grid-cols-2 grid-rows-2 gap-4 sm:h-[520px]">
            <div className="relative row-span-2 overflow-hidden rounded-[var(--round-xl)] bg-navy-950">
              <Image
                src="/brand/troy-allen-4arSmRCsjWU-unsplash.jpg"
                alt="Two roofers working on a steep roof under a clear sky."
                fill
                sizes="(min-width: 1024px) 280px, 50vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
            <div className="relative overflow-hidden rounded-[var(--round-xl)] bg-navy-950">
              <Image
                src="/brand/pexels-guvo59-31762405.jpg"
                alt="A roofer working from a lift on a red brick building."
                fill
                sizes="(min-width: 1024px) 280px, 50vw"
                className="object-cover"
              />
            </div>
            <div className="relative overflow-hidden rounded-[var(--round-xl)] bg-navy-950">
              <Image
                src="/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg"
                alt="A contractor in work gloves using a power drill."
                fill
                sizes="(min-width: 1024px) 280px, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <h2 id="about-who" className="section-title">
              Made for roofers, <span className="text-brand-strong">from one truck to a fleet.</span>
            </h2>
            <ul className="mt-8 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {audiences.map(({ title, body }) => (
                <li key={title} className="py-5">
                  <h3 className="text-lg font-bold text-navy-950">{title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[var(--color-text-muted)]">{body}</p>
                </li>
              ))}
            </ul>
            <Link
              href="/features"
              className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-navy-950 underline-offset-4 hover:underline"
            >
              See every feature
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

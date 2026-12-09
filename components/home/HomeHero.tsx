import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { HeroWorkspace } from "@/components/home/hero-workspace";
import { formatPrice, plans } from "@/components/landing/pricing-data";
import { site } from "@/lib/site";

const trust = [
  "14-day free trial",
  "No setup fees",
  `Plans from ${formatPrice(plans.individual.price)}/month`,
];

export default function HomeHero() {
  return (
    <section className="bg-white pt-2 md:pt-1" aria-labelledby="hero-title">
      {/* One job-site photo behind the whole hero: copy on top, the product
          card sitting on the roof and running off the bottom edge. */}
      <div className="w-full px-2 md:px-3">
        <div className="relative isolate overflow-hidden rounded-[var(--round-xl)] bg-navy-950">
          <Image
            src="/brand/hero-roofers.jpg"
            alt="Two roofers passing tiles across a half-finished roof."
            fill
            preload
            sizes="100vw"
            className="-z-20 object-cover object-[50%_35%]"
          />
          {/* Navy scrim so the copy keeps AA contrast over any part of the photo. */}
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-b from-navy-950/90 via-navy-950/70 to-navy-950/20"
          />

          <div className="mx-auto w-full max-w-[1440px] px-6 pt-28 pb-12 md:px-12 md:pt-32 lg:px-16 lg:pt-40 lg:pb-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
              <h1 className="hero-title max-w-[14ch] text-balance !text-white" id="hero-title">
                Win more roofs with the{" "}
                <span className="relative inline-block bg-linear-to-r from-brand via-[#F0567A] to-[#9B85FF] bg-clip-text pr-1 text-transparent">
                  AI-powered
                  <Sparkles
                    aria-hidden="true"
                    className="absolute -top-2 -right-4 size-5 fill-[#9B85FF] text-[#9B85FF] sm:-top-3 sm:-right-5 sm:size-6"
                  />
                </span>{" "}
                roofing CRM.
              </h1>

              <div className="lg:pb-2">
                <p className="hero-lede max-w-[30rem] !text-white/85">
                  RoofX is the roofing CRM that runs every job from the first call
                  to the final invoice. Leads, inspections, insurance scopes, scheduling,
                  and payments, finally in one place.
                </p>
                <div className="hero__actions">
                  <a className="button button--primary button--lg" href={site.registerUrl}>
                    Start free trial
                    <ArrowRight aria-hidden="true" className="button__icon" />
                  </a>
                  <Link className="button button--secondary button--lg" href="/features">
                    See how it works
                  </Link>
                </div>
              </div>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/85 lg:mt-10">
              {trust.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check aria-hidden className="size-4 text-[#6EE7B7]" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="px-4 pt-4 sm:px-10 lg:pt-8">
            <HeroWorkspace className="mx-auto max-w-6xl rounded-t-2xl rounded-b-none border-b-0 border-white/40 shadow-raised" />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  CircleDollarSign,
  UserPlus,
} from "lucide-react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import { site } from "@/lib/site";

const jumpLinks = [
  { label: "Pipeline", href: "#pipeline" },
  { label: "Insurance AI", href: "#insurance" },
  { label: "Proposals", href: "#proposals" },
  { label: "Homeowners & crews", href: "#people" },
  { label: "Training & AI", href: "#ai" },
  { label: "Everything else", href: "#more" },
];

function FloatChip({
  className,
  delay,
  icon,
  title,
  detail,
}: {
  className: string;
  delay: string;
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <div
      className={`fx-float absolute flex items-center gap-3 rounded-lg bg-white/95 p-3 pr-4 shadow-raised ring-1 ring-navy-900/10 backdrop-blur ${className}`}
      style={{ animationDelay: delay }}
    >
      {icon}
      <span>
        <span className="block text-xs font-bold text-navy-950">{title}</span>
        <span className="block text-xs text-navy-900/75">{detail}</span>
      </span>
    </div>
  );
}

export default function FeaturesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-4 pt-12 pb-16 md:px-8 md:pt-16 md:pb-24">
      <DotGridBackground />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="fx-hero-copy">
          <h1 className="hero-title text-balance">
            One platform. <span className="text-brand">Every roof.</span>
          </h1>
          <p className="hero-lede mt-6 max-w-md text-navy-900/80">
            Leads, proposals, crews and payments, from first call to paid in
            full.
          </p>
          <div className="hero__actions">
            <a
              href={site.registerUrl}
              className="button button--primary button--lg"
            >
              Get started
              <ArrowUpRight aria-hidden="true" className="button__icon" />
            </a>
            <Link
              href="/pricing"
              className="button button--secondary button--lg"
            >
              See pricing
            </Link>
          </div>
        </div>

        <div className="fx-hero-visual relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-950 shadow-raised">
            <Image
              src="/brand/pexels-ennis-zhu-511510942-16209099.jpg"
              alt="A roofer in a red hard hat and safety harness working on a tiled roof."
              fill
              preload
              sizes="(min-width: 1152px) 576px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-navy-950/40 to-transparent"
            />
          </div>

          <div aria-hidden="true">
            <FloatChip
              className="top-6 -left-3 sm:-left-8"
              delay="0s"
              icon={
                <span className="grid size-9 place-items-center rounded-md bg-brand/10 text-brand">
                  <UserPlus className="size-4" />
                </span>
              }
              title="New lead"
              detail="Retail · Roof replacement"
            />
            <FloatChip
              className="top-1/2 -right-3 sm:-right-8"
              delay="-2s"
              icon={
                <span className="grid size-9 place-items-center rounded-md bg-public-success-panel text-public-success">
                  <BadgeCheck className="size-4" />
                </span>
              }
              title="Proposal signed"
              detail="Better option · $17,850"
            />
            <FloatChip
              className="-bottom-5 left-6 sm:left-10"
              delay="-4s"
              icon={
                <span className="grid size-9 place-items-center rounded-md bg-navy-950 text-white">
                  <CircleDollarSign className="size-4" />
                </span>
              }
              title="Paid in full"
              detail="Invoice #1042"
            />
          </div>
        </div>
      </div>

      <nav aria-label="Jump to a feature" className="mx-auto mt-16 max-w-6xl">
        <ul className="flex flex-wrap justify-center gap-2">
          {jumpLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-full border border-navy-900/10 bg-white px-4 text-sm font-semibold text-navy-900/75 transition-colors hover:border-brand hover:text-navy-950"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

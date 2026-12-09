import Link from "next/link";
import { ArrowRight } from "lucide-react";
import RotatingWord from "@/components/home/RotatingWord";
import { PageHero } from "@/components/landing/page-hero";
import { site } from "@/lib/site";

export const words = [
  "Pipeline",
  "Claims",
  "Proposals",
  "Homeowners",
  "Subcontractors",
  "Commissions",
  "Training",
];

/** Same header as every page: title, lede and buttons, then a wide photo. */
export default function FeaturesHero() {
  return (
    <PageHero
      id="hero-title"
      title={
        <>
          <span className="sr-only">
            One CRM for your pipeline, insurance claims, proposals,
            homeowners, subcontractors, commissions and training
          </span>
          <span aria-hidden="true" className="features-title">
            <span className="features-title__lead">One CRM</span>{" "}
            <span className="features-title__soft">for your</span>
            <br />
            <RotatingWord words={words} interval={2600} />
          </span>
        </>
      }
      description="Leads, insurance claims, proposals, scheduling, commissions, and training. Every part of a roofing job, from first knock to final payout, in one workspace."
      actions={
        <>
          <a href={site.registerUrl} className="button button--primary button--lg">
            Start free trial
            <ArrowRight aria-hidden="true" className="button__icon" />
          </a>
          <Link href="/contact" className="button button--secondary button--lg">
            Contact us
          </Link>
        </>
      }
      image={{
        src: "/brand/pexels-rstephens-37677476.jpg",
        alt: "A roofing team working on a house roof.",
        position: "object-[50%_45%]",
      }}
    />
  );
}

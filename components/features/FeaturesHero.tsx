import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

/** Same layout as the pricing hero, with a photo on the right. */
export default function FeaturesHero() {
  return (
    <PageHero
      id="hero-title"
      background="white"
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
      description="Every part of a roofing job, from first lead to final payout, in one connected workspace."
      actions={
        <>
          <Link href="/contact" className="button button--secondary button--lg">
            Contact us
          </Link>
          <a href={site.registerUrl} className="button button--primary button--lg">
            Get started
            <ArrowUpRight aria-hidden="true" className="button__icon" />
          </a>
        </>
      }
      media={
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-950 shadow-raised lg:aspect-[4/5]">
          <Image
            src="/brand/pexels-rstephens-37677476.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover object-[50%_45%]"
          />
        </div>
      }
    />
  );
}

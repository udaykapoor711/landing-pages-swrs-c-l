import { publicMetadata } from "@/lib/public-metadata";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/landing/page-hero";
import { PricingPlanner } from "@/components/landing/pricing-planner";
import {
  PricingCompare,
  PricingFaq,
  PricingSteps,
} from "@/components/landing/pricing-sections";
import { site } from "@/lib/site";

export const metadata = publicMetadata(
  "Pricing",
  "Simple monthly or yearly plans for owner-operators and growing roofing teams.",
  "/pricing",
);

export default function PricingPage() {
  return (
    <main className="public-page flex-1 bg-white">
      <PageHero
        title={
          <>
            One flat price. <span className="text-brand-strong">Every tool your team needs.</span>
          </>
        }
        description="No setup fees and no surprises. Start on your own, bring your team in when you're ready, and change plans from settings any time."
        points={["14-day free trial", "No setup fees", "Monthly or yearly billing"]}
        image={{
          src: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
          alt: "Two roofers in high-visibility shirts working on a shingle roof.",
          position: "object-[50%_70%]",
        }}
        actions={
          <>
            <a
              href={site.registerUrl}
              className="button button--primary button--lg"
            >
              Start free trial
              <ArrowRight aria-hidden="true" className="button__icon" />
            </a>
            <Link href="/contact" className="button button--secondary button--lg">
              Contact us
            </Link>
          </>
        }
      />
      <PricingPlanner />
      <PricingSteps />
      <PricingCompare />
      <PricingFaq />
    </main>
  );
}

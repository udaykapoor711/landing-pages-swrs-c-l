import { publicMetadata } from "@/lib/public-metadata";
import { ArrowUpRight } from "lucide-react";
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
  "Simple monthly or yearly plans for owner-operators and growing roofing crews.",
  "/pricing",
);

export default function PricingPage() {
  return (
    <main className="public-page flex-1 bg-white">
      <PageHero
        title={
          <>
            A plan that fits <span className="text-brand">your crew.</span>
          </>
        }
        description="Clear monthly or yearly plans. Start on your own, then bring your team in when you're ready."
        background="white"
        actions={
          <>
            <Link
              href="/contact"
              className="button button--secondary button--lg"
            >
              Contact us
            </Link>
            <a
              href={site.registerUrl}
              className="button button--primary button--lg"
            >
              Get started
              <ArrowUpRight aria-hidden="true" className="button__icon" />
            </a>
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

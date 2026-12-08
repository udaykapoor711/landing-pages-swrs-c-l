import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import RotatingWord from "@/components/home/RotatingWord";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import { site } from "@/lib/site";

const words = [
  "Pipeline",
  "Claims",
  "Proposals",
  "Homeowners",
  "Subcontractors",
  "Commissions",
  "Training",
];

/** Same photo panel and headline style as the home hero. */
export default function FeaturesHero() {
  return (
    <section className="hero hero--dot-grid" aria-labelledby="hero-title">
      <DotGridBackground />
      <div className="hero__panel">
        <div className="hero__media">
          <Image
            src="/brand/pexels-rstephens-37677476.jpg"
            alt=""
            fill
            preload
            sizes="(min-width: 1440px) 1400px, 100vw"
            className="object-cover object-[50%_45%]"
          />
        </div>

        <div className="hero__content">
          <div className="hero__copy hero__copy--wide">
            <h1 className="hero-title hero__title" id="hero-title">
              <span className="sr-only">
                AI-powered tools for your pipeline, insurance claims, proposals,
                homeowners, subcontractors, commissions and training
              </span>
              <span aria-hidden="true">
                <span className="relative inline-block bg-linear-to-r from-brand via-[#F0567A] to-[#7C5CFF] bg-clip-text pr-1 text-transparent">
                  AI-powered
                  <Sparkles
                    aria-hidden="true"
                    className="absolute -top-2 -right-4 size-5 fill-[#7C5CFF] text-[#7C5CFF] sm:-top-3 sm:-right-5 sm:size-6"
                  />
                </span>{" "}
                tools{" "}
                <span className="hero__title-tail">
                  for your <RotatingWord words={words} interval={2600} />
                </span>
              </span>
            </h1>
            <p className="hero-lede hero__lede">
              Every part of a roofing job, from first lead to final payout, in
              one connected workspace.
            </p>
            <div className="hero__actions">
              <a
                className="button button--primary button--lg"
                href={site.registerUrl}
              >
                Get started
                <ArrowUpRight aria-hidden="true" className="button__icon" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

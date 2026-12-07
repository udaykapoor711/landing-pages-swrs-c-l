import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
// Copilot hero visual is on hold until the right-side design is confirmed.
// import { HeroCopilotFlow } from "@/components/home/hero-copilot-flow";
import { HeroWorkspace } from "@/components/home/hero-workspace";
import {
  HeroStageProvider,
  HeroStageWord,
} from "@/components/home/hero-stage";
import heroContent from "@/data/hero.json";
import { site } from "@/lib/site";

export default function HomeHero() {
  const { image, headline, description, action, trust } = heroContent;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__panel">
        <div className="hero__media">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1440px) 1400px, 100vw"
            className="hero__image"
          />
        </div>

        {/* One provider drives both the headline word and the Copilot stage, so they stay in sync. */}
        <HeroStageProvider>
          <div className="hero__content">
            <div className="hero__copy">
              <h1 className="hero-title hero__title" id="hero-title">
                <span className="sr-only">{headline.accessibleText}</span>
                <span aria-hidden="true">
                  {headline.prefix}{" "}
                  <span className="relative inline-block bg-linear-to-r from-brand via-[#F0567A] to-[#7C5CFF] bg-clip-text pr-1 text-transparent">
                    {headline.highlight}
                    <Sparkles
                      aria-hidden="true"
                      className="absolute -top-2 -right-4 size-5 fill-[#7C5CFF] text-[#7C5CFF] sm:-top-3 sm:-right-5 sm:size-6"
                    />
                  </span>{" "}
                  {headline.product}{" "}
                  <span className="hero__title-tail">
                    {headline.rotatingWordPrefix} <HeroStageWord />
                  </span>
                </span>
              </h1>
              <p className="hero-lede hero__lede">{description}</p>
              <div className="hero__actions">
                <a
                  className="button button--primary button--lg"
                  href={site.registerUrl}
                >
                  {action.label}
                  <ArrowUpRight aria-hidden="true" className="button__icon" />
                </a>
              </div>
              <p className="hero__trust">
                {trust[0]} <span aria-hidden="true">,</span> {trust[1]}
              </p>
            </div>

            {/* Previous hero visual (Roof Copilot chat flow) — kept for when it's confirmed.
            <div id="roof-copilot" className="hero__preview scroll-mt-24">
              <HeroCopilotFlow />
            </div>
            */}
            <div id="roof-copilot" className="hero__preview scroll-mt-24">
              <HeroWorkspace />
            </div>
          </div>
        </HeroStageProvider>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { HeroWorkspace } from "@/components/home/hero-workspace";
import {
  HeroStageProvider,
  HeroStageWord,
} from "@/components/home/hero-stage";
import heroContent from "@/data/hero.json";
import { site } from "@/lib/site";
import styles from "./HomeHeroFullBleed.module.css";

/**
 * Home hero, variation 2: the photo runs edge to edge behind the nav,
 * copy sits on a navy scrim on the left, the workspace preview on the right.
 */
export default function HomeHeroFullBleed() {
  const { image, headline, description, action, trust } = heroContent;

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          sizes="100vw"
          className={styles.image}
        />
      </div>

      <HeroStageProvider>
        <div className={styles.content}>
          <div className={styles.copy}>
            <h1 className={styles.title} id="hero-title">
              <span className="sr-only">{headline.accessibleText}</span>
              <span aria-hidden="true">
                {headline.prefix}{" "}
                <span className={styles.highlight}>
                  {headline.highlight}
                  <Sparkles aria-hidden="true" className={styles.sparkle} />
                </span>{" "}
                {headline.product}{" "}
                <span className={styles.tail}>
                  {headline.rotatingWordPrefix} <HeroStageWord />
                </span>
              </span>
            </h1>
            <p className={styles.lede}>{description}</p>
            <div className={styles.actions}>
              <a
                className="button button--primary button--lg"
                href={site.registerUrl}
              >
                {action.label}
                <ArrowUpRight aria-hidden="true" className="button__icon" />
              </a>
            </div>
            <ul className={styles.trust}>
              {trust.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div id="roof-copilot" className={`${styles.preview} scroll-mt-24`}>
            <HeroWorkspace />
          </div>
        </div>
      </HeroStageProvider>
    </section>
  );
}

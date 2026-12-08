import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import { site } from "@/lib/site";
import styles from "./TrialCta.module.css";

export default function TrialCta() {
  return (
    <section className={styles.section} aria-labelledby="trial-cta-title">
      <DotGridBackground />
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>14-day free trial</p>
          <h2 id="trial-cta-title" className={styles.title}>
            Try RoofX free for <span className={styles.accent}>14 days.</span>
          </h2>
          <p className={styles.lede}>
            Bring your leads, jobs, and crews into one workspace and see how
            RoofX fits your roofing business. Your free trial is available now.
          </p>
        </div>
        <div className={styles.actions}>
          <a href={site.registerUrl} className="button button--primary button--lg">
            Start free trial
            <ArrowUpRight aria-hidden="true" className="button__icon" />
          </a>
          <Link href="/pricing" className={`button button--lg ${styles.secondary}`}>
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}

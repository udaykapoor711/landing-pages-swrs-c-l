import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import styles from "./TrialCta.module.css";

export default function TrialCta() {
  return (
    <section className={styles.section} aria-labelledby="trial-cta-title">
      <div className={styles.frame}>
        <div className={styles.card}>
          <Image
            src="/brand/pexels-rstephens-37677476.jpg"
            alt=""
            fill
            sizes="(min-width: 1392px) 1344px, 100vw"
            className={styles.photo}
          />
          <div className={styles.copy}>
            <h2 id="trial-cta-title" className={styles.title}>
              Less time in the office. <span className={styles.accent}>More time on roofs.</span>
            </h2>
            <p className={styles.lede}>
              Bring your leads, jobs, and team into RoofX free for 14 days. No
              setup fees, and you can change plans any time.
            </p>
            <div className={styles.actions}>
              <a href={site.registerUrl} className="button button--primary button--lg">
                Start free trial
                <ArrowRight aria-hidden="true" className="button__icon" />
              </a>
              <Link href="/contact" className={`button button--lg ${styles.secondary}`}>
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

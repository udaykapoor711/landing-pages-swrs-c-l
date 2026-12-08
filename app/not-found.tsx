import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/landing/page-hero";
import { site } from "@/lib/site";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: `Page not found — ${site.name}`,
  description: "The page you're looking for doesn't exist or has moved.",
};

const destinations = [
  { href: "/features", label: "Features", detail: "See what RoofX does" },
  { href: "/pricing", label: "Pricing", detail: "Plans for every crew size" },
  { href: "/faqs", label: "FAQs", detail: "Quick answers" },
  { href: "/contact", label: "Contact", detail: "Talk to our team" },
];

function JobCard() {
  return (
    <div className={styles.card} aria-label="Where to go next">
      <div className={styles.cardHeader}>
        <span className={styles.jobId}>Job #404</span>
        <span className={styles.status}>
          <span className={styles.statusDot} aria-hidden="true" />
          Not found
        </span>
      </div>
      <p className={styles.code} aria-hidden="true">
        4<span className={styles.codeAccent}>0</span>4
      </p>
      <p className={styles.note}>
        No roof at this address. Try one of these instead:
      </p>
      <ul className={styles.list}>
        {destinations.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={styles.link}>
              <span>
                <span className={styles.linkLabel}>{item.label}</span>
                <span className={styles.linkDetail}>{item.detail}</span>
              </span>
              <ArrowRight aria-hidden="true" className={styles.linkIcon} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function NotFound() {
  return (
    <main className="public-page flex-1 bg-cream">
      <PageHero
        id="not-found-title"
        title={
          <>
            This page fell <span className="text-public-accent">off the roof.</span>
          </>
        }
        description="The page you're looking for doesn't exist or has moved. Let's get you back on solid ground."
        actions={
          <>
            <Link href="/" className="button button--primary button--lg">
              Back to home
            </Link>
            <a href={site.registerUrl} className="button button--secondary button--lg">
              Start free trial
              <ArrowUpRight aria-hidden="true" className="button__icon" />
            </a>
          </>
        }
        media={<JobCard />}
      />
    </main>
  );
}

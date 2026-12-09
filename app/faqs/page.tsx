import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaqBrowser } from "@/components/landing/faq-browser";
import { PageHero } from "@/components/landing/page-hero";
import { faqCategories } from "@/data/faq";
import { publicMetadata } from "@/lib/public-metadata";
import { site } from "@/lib/site";

export const metadata = publicMetadata(
  "FAQ",
  "Answers about RoofX: insurance jobs, proposals, scheduling, homeowners, subcontractors, Roof Copilot, team training, and plans.",
  "/faqs",
);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqCategories.flatMap((category) =>
    category.questions.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  ),
};

export default function FaqPage() {
  return (
    <main data-page="faq" className="public-page flex flex-1 flex-col bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        title={
          <>
            Everything you want to know <span className="text-brand-strong">before you switch.</span>
          </>
        }
        description="How RoofX works for your office, your field team, your subcontractors, and the homeowners you build for."
        image={{
          src: "/brand/pexels-jim-mclain-195344095-11467876.jpg",
          alt: "Workers laying clay tiles across a large roof.",
          position: "object-[50%_40%]",
        }}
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
      />

      <FaqBrowser categories={faqCategories} />
    </main>
  );
}

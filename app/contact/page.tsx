import { publicMetadata } from "@/lib/public-metadata";
import Link from "next/link";
import { ArrowUpRight, CircleHelp, LifeBuoy, Mail } from "lucide-react";
import { PageHero } from "@/components/landing/page-hero";
import { ContactForm } from "@/components/landing/contact-form";
import { site } from "@/lib/site";

export const metadata = publicMetadata(
  "Contact Us",
  "Talk to the RoofX team about sales, support, or billing.",
  "/contact",
);

const channels = [
  {
    icon: Mail,
    title: "Email us",
    body: "We usually reply within one business day.",
    action: site.contactEmail,
    href: `mailto:${site.contactEmail}`,
  },
  {
    icon: LifeBuoy,
    title: "Existing customers",
    body: "Sign in to get help with your account.",
    action: "Go to RoofX",
    href: site.loginUrl,
  },
  {
    icon: CircleHelp,
    title: "Quick answers",
    body: "Common questions about RoofX and Roof Copilot.",
    action: "Read the FAQ",
    href: "/faqs",
  },
];

export default function ContactPage() {
  return (
    <main className="public-page flex-1 bg-white">
      <PageHero
        title={
          <>
            Let&apos;s get your team <span className="text-brand-strong">set up.</span>
          </>
        }
        description="Questions about RoofX, pricing, or moving your jobs over? Send us a note and a real person will get back to you."
        image={{
          src: "/brand/pexels-ennis-zhu-511510942-16209099.jpg",
          alt: "A roofer in a safety harness working on a tiled roof.",
          position: "object-[50%_35%]",
        }}
      />
      <section className="section bg-white">
        <div className="container-x grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div className="rounded-[var(--round-xl)] border border-[var(--color-border)] bg-white p-6 shadow-resting sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-navy-950">
              Send us a message
            </h2>
            <p className="mt-2 mb-8 text-base text-navy-900/80">
              Tell us what you need and the right person will follow up.
            </p>
            <ContactForm />
          </div>

          <ul aria-label="Other ways to get help" className="divide-y divide-[var(--color-border)] self-start overflow-hidden rounded-[var(--round-xl)] border border-[var(--color-border)] bg-[var(--color-surface)]">
            {channels.map(({ icon: Icon, title, body, action, href }) => {
              const external =
                href.startsWith("http") || href.startsWith("mailto");
              const className =
                "group mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-public-accent underline-offset-4 hover:underline";
              return (
                <li
                  key={title}
                  className="p-6"
                >
                  <h2 className="flex items-center gap-2 text-base font-bold text-navy-950">
                    <Icon aria-hidden className="size-4 text-navy-900/60" />
                    {title}
                  </h2>
                  <p className="mt-1 text-sm text-navy-900/80">{body}</p>
                  {external ? (
                    <a href={href} className={className}>
                      {action}{" "}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  ) : (
                    <Link href={href} className={className}>
                      {action}{" "}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </main>
  );
}

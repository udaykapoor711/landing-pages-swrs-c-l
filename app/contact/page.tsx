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
    body: "Common questions about RoofX and Roof Copilot / AI.",
    action: "Read the FAQ",
    href: "/faqs",
  },
];

export default function ContactPage() {
  return (
    <main className="public-page flex-1 bg-cream">
      <PageHero
        title={
          <>
            Let&apos;s talk <span className="text-public-accent">roofing.</span>
          </>
        }
        description="Questions about RoofX, pricing, or getting your team set up? Send us a note and we'll get back to you."
      />
      <section className="bg-white px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div className="rounded-3xl border border-navy-900/8 bg-public-panel p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-3xl">
              Send us a message
            </h2>
            <p className="mt-2 mb-8 text-base text-navy-900/80">
              Tell us what you need and the right person will follow up.
            </p>
            <ContactForm />
          </div>

          <ul aria-label="Other ways to get help" className="space-y-4">
            {channels.map(({ icon: Icon, title, body, action, href }) => {
              const external =
                href.startsWith("http") || href.startsWith("mailto");
              const className =
                "group mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-public-accent underline-offset-4 hover:underline";
              return (
                <li
                  key={title}
                  className="rounded-3xl border border-navy-900/8 bg-white p-6 shadow-[0_18px_50px_-36px_rgb(0_19_56/0.35)]"
                >
                  <span className="grid size-11 place-items-center rounded-2xl bg-public-peach text-public-accent">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h2 className="mt-4 text-lg font-bold text-navy-950">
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

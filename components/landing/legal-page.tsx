import type { ReactNode } from "react"
import { PageHero } from "@/components/landing/page-hero"
import { site } from "@/lib/site"

export type LegalSection = { id: string; title: string; body: ReactNode }

export function LegalPage({ title, description, sections }: { title: ReactNode; description: string; sections: LegalSection[] }) {
  return (
    <main className="public-page flex-1 bg-cream">
      <PageHero title={title} description={description} background="white" />
      <section className="bg-white px-4 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-(--container) gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:self-start lg:overflow-y-auto lg:p-1">
            <p className="text-xs font-bold tracking-[0.16em] text-navy-900/75 uppercase">On this page</p>
            <ol className="mt-4 text-sm">
              {sections.map(({ id, title }, index) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex min-h-11 items-baseline gap-3 rounded-sm px-1 py-3 text-navy-900/80 underline-offset-4 transition-colors hover:text-public-accent hover:underline">
                    <span aria-hidden className="w-5 shrink-0 text-xs leading-5 text-public-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    {title}
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-xs text-navy-900/75">Last updated {site.legalUpdated}</p>
          </nav>

          <article className="max-w-[68ch] space-y-12">
            {sections.map(({ id, title, body }, index) => (
              <section key={id} id={id} className="scroll-mt-28">
                <h2 className="flex items-baseline gap-3 text-2xl font-extrabold tracking-[-0.03em] text-navy-950 sm:text-3xl">
                  <span aria-hidden className="text-sm font-medium text-public-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-navy-900/80 [&_a]:font-semibold [&_a]:text-public-accent [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                  {body}
                </div>
              </section>
            ))}
          </article>
        </div>
      </section>
    </main>
  )
}

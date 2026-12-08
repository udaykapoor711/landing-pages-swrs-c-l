import type { ReactNode } from "react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";

type PageHeroProps = {
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  background?: "cream" | "white";
  /** Optional visual shown to the right of the copy on large screens. */
  media?: ReactNode;
  id?: string;
};

export function PageHero({ title, description, actions, background = "cream", media, id }: PageHeroProps) {
  return (
    <section
      aria-labelledby={id}
      className={`relative isolate px-4 py-16 md:px-8 md:py-24 ${background === "white" ? "bg-white" : "bg-cream"}`}
    >
      <DotGridBackground />
      <div
        className={`mx-auto max-w-(--container) ${media ? "grid items-center gap-10 lg:grid-cols-12 lg:gap-12" : ""}`}
      >
        <div className={media ? "lg:col-span-7" : undefined}>
          <h1 id={id} className="hero-title max-w-4xl text-balance">
            {title}
          </h1>
          <p className="hero-lede mt-6 max-w-xl text-navy-900/80">{description}</p>
          {actions && <div className="hero__actions">{actions}</div>}
        </div>
        {media && <div className="lg:col-span-5">{media}</div>}
      </div>
    </section>
  );
}

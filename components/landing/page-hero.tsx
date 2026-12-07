import type { ReactNode } from "react";
import { DotGridBackground } from "@/components/landing/dot-grid-background";

type PageHeroProps = {
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  background?: "cream" | "white";
};

export function PageHero({ title, description, actions, background = "cream" }: PageHeroProps) {
  return (
    <section className={`relative isolate px-4 py-16 md:px-8 md:py-24 ${background === "white" ? "bg-white" : "bg-cream"}`}>
      <DotGridBackground />
      <div className="mx-auto max-w-(--container)">
        <h1 className="hero-title max-w-4xl text-balance">
          {title}
        </h1>
        <p className="hero-lede mt-6 max-w-xl text-navy-900/80">{description}</p>
        {actions && <div className="hero__actions">{actions}</div>}
      </div>
    </section>
  );
}

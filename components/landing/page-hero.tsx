import Image from "next/image";
import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: ReactNode;
  description: string;
  actions?: ReactNode;
  /** Kept for existing callers; every page header uses the home hero look. */
  background?: "cream" | "white";
  /** Short proof points shown under the header, like the home hero. */
  points?: string[];
  /** Wide job-site photo under the header, like the home hero panel. */
  image?: { src: string; alt: string; position?: string };
  /** Content placed over the bottom of the photo (or alone when there is no photo). */
  media?: ReactNode;
  id?: string;
};

/**
 * Same layout as the home hero: oversized title on the left, lede and
 * buttons on the right, proof points, then a full-width rounded photo.
 */
export function PageHero({
  title,
  description,
  actions,
  points,
  image,
  media,
  id = "page-title",
}: PageHeroProps) {
  return (
    <section className="bg-dots bg-white" aria-labelledby={id}>
      <div className="container-x pt-32 pb-12 md:pt-36 lg:pt-44 lg:pb-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <h1 id={id} className="hero-title page-title max-w-[16ch] text-balance">
            {title}
          </h1>

          <div className="lg:pb-2">
            <p className="hero-lede max-w-[30rem]">{description}</p>
            {actions && <div className="hero__actions">{actions}</div>}
          </div>
        </div>

        {points && points.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[var(--color-text-muted)] lg:mt-10">
            {points.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden className="size-4 text-public-success" strokeWidth={2.5} />
                {item}
              </li>
            ))}
          </ul>
        )}

        {!image && media && <div className="mt-10">{media}</div>}
      </div>

      {image && (
        <div className="mx-auto w-full max-w-[1392px] px-4 md:px-6">
          <div
            className={cn(
              "relative isolate overflow-hidden rounded-[var(--round-xl)] bg-navy-950",
              media
                ? "px-4 pt-40 sm:px-10 sm:pt-56 lg:pt-64"
                : "h-60 sm:h-80 lg:h-[440px]",
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1392px) 1344px, 100vw"
              className={cn("object-cover", image.position ?? "object-center")}
            />
            {media && <div className="relative">{media}</div>}
          </div>
        </div>
      )}
    </section>
  );
}

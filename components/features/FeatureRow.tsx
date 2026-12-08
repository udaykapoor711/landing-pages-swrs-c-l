import type { ReactNode } from "react";
import { Check } from "lucide-react";

type FeatureRowProps = {
  id?: string;
  title: ReactNode;
  body: string;
  points: string[];
  visual: ReactNode;
  reverse?: boolean;
};

/** One feature: a short headline, one line of copy, three chips and a big visual. */
export function FeatureRow({
  id,
  title,
  body,
  points,
  visual,
  reverse,
}: FeatureRowProps) {
  return (
    <div
      id={id}
      className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      <div className={reverse ? "lg:order-2" : undefined}>
        <h3 className="text-3xl font-extrabold tracking-[-0.03em] text-balance text-navy-950 sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-navy-900/75">
          {body}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {points.map((point) => (
            <li
              key={point}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-navy-950 ring-1 ring-navy-900/10"
            >
              <Check
                aria-hidden
                className="size-3.5 text-brand"
                strokeWidth={3}
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <div className={reverse ? "lg:order-1" : undefined}>{visual}</div>
    </div>
  );
}

export function SectionHeading({
  id,
  children,
  lede,
}: {
  id: string;
  children: ReactNode;
  lede?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2
        id={id}
        className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
      >
        {children}
      </h2>
      {lede && (
        <p className="mt-4 text-base leading-relaxed text-navy-900/75 sm:text-lg">
          {lede}
        </p>
      )}
    </div>
  );
}

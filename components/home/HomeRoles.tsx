"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useSectionReveal } from "@/components/home/use-home-motion";
import { cn } from "@/lib/utils";

type Role = {
  title: string;
  description: string;
  group: string;
  image: string;
  alt: string;
  position?: string;
};

const roles: Role[] = [
  {
    title: "Owners & admins",
    description: "See every job, every dollar, and every team without calling anyone. Set who sees what and manage billing.",
    group: "Office team",
    image: "/brand/pexels-guvo59-31762405.jpg",
    alt: "A roofer working from a lift on the roof of a red brick building.",
    position: "object-[60%_center]",
  },
  {
    title: "Office & managers",
    description: "Run the calendar, proposals, and invoices for every job from one screen.",
    group: "Office team",
    image: "/brand/pexels-jim-mclain-195344095-11467876.jpg",
    alt: "Workers laying clay tiles across a large roof.",
  },
  {
    title: "Sales & field staff",
    description: "Work assigned leads, run inspections, and update the job right from the roof.",
    group: "Office team",
    image: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
    alt: "Two roofers in high-visibility shirts working on a shingle roof.",
  },
  {
    title: "Subcontractors",
    description: "Their own sign-in for assigned jobs and work orders. Nothing else of yours.",
    group: "Own portal",
    image: "/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg",
    alt: "A contractor in work gloves fastening boards with a power drill.",
  },
  {
    title: "Homeowners",
    description: "Review, sign, and follow their project from a shared link. No password to forget.",
    group: "No sign-in",
    image: "/brand/crew-brick-house-roof.jpg",
    alt: "A roofing team working on the roof of a brick house.",
    position: "object-[40%_center]",
  },
];

export default function HomeRoles() {
  const sectionRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useSectionReveal(sectionRef, { stagger: 0.08, y: 24 });

  return (
    <section ref={sectionRef} aria-labelledby="roles-heading" className="section bg-white">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="roles-heading" data-reveal className="section-title max-w-xl">
            One CRM. Every person on the job.
          </h2>
          <p data-reveal className="section-lede max-w-xl">
            Your office works in the CRM, subcontractors get their own portal,
            and homeowners follow along from a link. Everyone sees exactly what
            they need.
          </p>
        </div>
      </div>

      <div data-reveal className="mx-auto mt-12 w-full max-w-[1392px] md:px-6">
        <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:px-0 lg:h-[520px] lg:overflow-visible lg:pb-0">
          {roles.map((role, i) => {
            const expanded = i === open;
            return (
              <li
                key={role.title}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                tabIndex={0}
                className={cn(
                  "group relative isolate flex h-[440px] w-[78vw] shrink-0 cursor-pointer snap-start flex-col justify-end overflow-hidden rounded-[var(--round-xl)] bg-navy-950 p-6 text-white outline-none focus-visible:ring-4 focus-visible:ring-brand/60 sm:w-[340px]",
                  "lg:h-full lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)]",
                  expanded ? "lg:grow-[2.7]" : "lg:grow",
                )}
              >
                <Image
                  src={role.image}
                  alt={role.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 80vw"
                  className={cn(
                    "-z-20 object-cover transition-transform duration-700 ease-out",
                    role.position ?? "object-center",
                    expanded ? "scale-100" : "scale-[1.06]",
                  )}
                />
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-0 -z-10 bg-linear-to-t from-navy-950/90 via-navy-950/35 to-navy-950/15 transition-opacity duration-300",
                    expanded ? "opacity-90" : "opacity-100",
                  )}
                />
                <span
                  className={cn(
                    "mb-auto inline-flex self-start rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-md transition-colors duration-300",
                    expanded
                      ? "bg-brand text-white shadow-resting"
                      : "bg-white/15 text-white",
                  )}
                >
                  {role.group}
                </span>
                <h3 className="text-2xl font-bold tracking-[-0.02em]">{role.title}</h3>
                <p
                  className={cn(
                    "mt-2 max-w-sm text-base leading-relaxed text-white/85 transition-all duration-300",
                    expanded
                      ? "lg:translate-y-0 lg:opacity-100 lg:delay-150"
                      : "lg:pointer-events-none lg:h-0 lg:translate-y-1 lg:opacity-0",
                  )}
                >
                  {role.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

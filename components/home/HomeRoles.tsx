"use client";

import { useState } from "react";
import Image from "next/image";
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
  const [open, setOpen] = useState(0);

  return (
    <section aria-labelledby="roles-heading" className="section bg-white">
      <div className="container-x">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 id="roles-heading" className="section-title max-w-xl">
            One CRM. Every person on the job.
          </h2>
          <p className="section-lede max-w-xl">
            Your office works in the CRM, subcontractors get their own portal,
            and homeowners follow along from a link. Everyone sees exactly what
            they need.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-12 w-full max-w-[1392px] md:px-6">
        <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:px-0 lg:h-[520px] lg:overflow-visible lg:pb-0">
          {roles.map((role, i) => {
            const expanded = i === open;
            return (
              <li
                key={role.title}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                tabIndex={0}
                className={cn(
                  "group relative isolate flex h-[440px] w-[78vw] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[var(--round-xl)] bg-navy-950 p-6 text-white outline-none focus-visible:ring-4 focus-visible:ring-brand/60 sm:w-[340px]",
                  "lg:h-full lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 lg:transition-[flex-grow] lg:duration-400 lg:ease-out",
                  expanded ? "lg:grow-[2.6]" : "lg:grow",
                )}
              >
                <Image
                  src={role.image}
                  alt={role.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 80vw"
                  className={cn("-z-20 object-cover", role.position ?? "object-center")}
                />
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-0 -z-10 bg-navy-950 transition-opacity duration-300",
                    expanded ? "opacity-45" : "opacity-55",
                  )}
                />
                <span className="mb-auto inline-flex self-start rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {role.group}
                </span>
                <h3 className="text-2xl font-bold tracking-[-0.02em]">{role.title}</h3>
                <p
                  className={cn(
                    "mt-2 max-w-sm text-base leading-relaxed text-white/85 transition-opacity duration-300",
                    expanded ? "lg:opacity-100 lg:delay-200" : "lg:pointer-events-none lg:h-0 lg:opacity-0",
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

import Image from "next/image";
import { DotGridBackground } from "@/components/landing/dot-grid-background";
import { SectionHeading } from "@/components/features/FeatureRow";
import { StatusTrackMock } from "@/components/features/mockups";

/* People: homeowners, subcontractors, sales reps ------------------- */

export const people = [
  {
    title: "Homeowners",
    line: "Review, sign and pay. No account needed.",
    image: "/brand/crew-brick-house-roof.jpg",
    alt: "A roofing crew replacing the roof of a large brick home, with ladders against the walls.",
    position: "object-center",
    mock: (
      <StatusTrackMock
        label="A homeowner proposal moving from Sent to Viewed to Accepted."
        heading="Your roof proposal"
        sub="Chen residence"
        steps={["Sent", "Viewed", "Accepted"]}
        value="$17,850"
      />
    ),
  },
  {
    title: "Subcontractors",
    line: "Their own portal for jobs, work orders and invoices.",
    image: "/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg",
    alt: "A contractor in work gloves fastening boards with a power drill.",
    position: "object-center",
    mock: (
      <StatusTrackMock
        label="A subcontractor job moving from Assigned to Started to Completed to Invoiced."
        heading="Tear-off & install"
        sub="Work order #318"
        steps={["Assigned", "Started", "Completed", "Invoiced"]}
        interval={1300}
      />
    ),
  },
  {
    title: "Sales reps",
    line: "Commissions tracked from request to payout.",
    image: "/brand/troy-allen-4arSmRCsjWU-unsplash.jpg",
    alt: "Two roofers working on the peak of a roof wrapped in house wrap, under a clear sky.",
    position: "object-[50%_85%]",
    mock: (
      <StatusTrackMock
        label="A commission request moving from Pending to Approved to Paid."
        heading="Final commission"
        sub="Martinez residence"
        steps={["Pending", "Approved", "Paid"]}
        value="$1,785"
        interval={1700}
      />
    ),
  },
];

export function FeaturesPeople() {
  return (
    <section
      id="people"
      aria-labelledby="people-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="people-heading"
          lede="Simple views for the people outside your office."
        >
          Everyone in the loop.{" "}
          <span className="text-brand">Nobody chasing.</span>
        </SectionHeading>
        <ul className="mx-auto mt-12 grid max-w-xl gap-10 md:max-w-none md:grid-cols-3 md:gap-6">
          {people.map((p) => (
            <li key={p.title} className="group flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-950">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1152px) 368px, (min-width: 768px) 33vw, 100vw"
                  className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none ${p.position}`}
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-navy-950/40 via-transparent to-transparent"
                />
              </div>
              <div className="relative -mt-14 mx-3 transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transition-none">
                {p.mock}
              </div>
              <h3 className="mt-6 text-xl font-extrabold tracking-[-0.02em] text-navy-950 sm:text-2xl">
                {p.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-navy-900/75 sm:text-base">
                {p.line}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

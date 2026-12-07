import Image from "next/image";
import { DotGridBackground } from "@/components/landing/dot-grid-background";

type Role = {
  title: string;
  description: string;
  image: string;
  alt: string;
  position?: string;
  access?: string;
};

const officeRoles: Role[] = [
  {
    title: "Owners & admins",
    description: "Set up the company, decide who sees what, and manage billing.",
    image: "/brand/pexels-guvo59-31762405.jpg",
    alt: "A roofer working from a lift on the roof of a red brick building.",
    position: "object-[60%_center]",
  },
  {
    title: "Office & managers",
    description: "Run the calendar, proposals, and invoices for every job.",
    image: "/brand/pexels-jim-mclain-195344095-11467876.jpg",
    alt: "Workers laying clay tiles across a large roof.",
  },
  {
    title: "Sales & field staff",
    description: "Work the leads, inspections, and jobs assigned to them.",
    image: "/brand/raze-solar-MyBBMM317A4-unsplash.jpg",
    alt: "Two roofers in high-visibility shirts working on a shingle roof.",
  },
];

const outsideRoles: Role[] = [
  {
    title: "Subcontractors",
    description: "Their own portal for assigned jobs and work orders.",
    access: "Own sign-in",
    image: "/brand/lxs-photography-BqscJWwv6bw-unsplash.jpg",
    alt: "A contractor in work gloves fastening boards with a power drill.",
  },
  {
    title: "Homeowners",
    description: "Review, sign, and follow their project from a shared link.",
    access: "No sign-in",
    image: "/brand/crew-brick-house-roof.jpg",
    alt: "A roofing crew working on the roof of a brick house, with ladders against the walls and materials on the lawn.",
    position: "object-[40%_center]",
  },
];

function GroupLabel({ children }: { children: string }) {
  return (
    <h3 className="text-xs font-bold tracking-[0.16em] text-navy-900/75 uppercase">
      {children}
    </h3>
  );
}

function PhotoCard({
  role,
  sizes,
  aspect,
}: {
  role: Role;
  sizes: string;
  aspect: string;
}) {
  const { title, description, image, alt, position, access } = role;
  return (
    <li
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-lg bg-navy-950 ${aspect}`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes={sizes}
        className={`-z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
          position ?? "object-center"
        }`}
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-navy-950/95 via-navy-950/40 to-transparent"
      />
      <div className="p-6 sm:p-8">
        {access && (
          <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            {access}
          </span>
        )}
        <h4 className="text-2xl font-extrabold tracking-[-0.02em] text-white">
          {title}
        </h4>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">
          {description}
        </p>
      </div>
    </li>
  );
}

export default function HomeRoles() {
  return (
    <section
      aria-labelledby="roles-heading"
      className="relative isolate bg-white px-4 py-16 sm:px-8 sm:py-24"
    >
      <DotGridBackground />
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="roles-heading"
            className="text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
          >
            The right view for <span className="text-brand">everyone on the job.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-navy-900/75 sm:text-lg">
            Your office team works in the CRM. Subcontractors and homeowners
            get their own simpler views.
          </p>
        </div>

        <div className="mt-12">
          <GroupLabel>Inside your office</GroupLabel>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {officeRoles.map((role) => (
              <PhotoCard
                key={role.title}
                role={role}
                aspect="aspect-[4/5]"
                sizes="(min-width: 1152px) 373px, (min-width: 768px) 33vw, 100vw"
              />
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <GroupLabel>Outside your office</GroupLabel>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {outsideRoles.map((role) => (
              <PhotoCard
                key={role.title}
                role={role}
                aspect="aspect-[4/3] md:aspect-[16/10]"
                sizes="(min-width: 1152px) 568px, (min-width: 768px) 50vw, 100vw"
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

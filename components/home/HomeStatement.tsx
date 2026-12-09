const points = [
  {
    title: "One record per job",
    body: "Photos, notes, scopes, change orders, and invoices stay with the job, not in someone's inbox.",
  },
  {
    title: "Built for insurance work",
    body: "Parse the carrier's scope into line items and track every supplement alongside the claim.",
  },
  {
    title: "Everyone in the loop",
    body: "Subcontractors get their own portal. Homeowners review and sign from a link, no account needed.",
  },
];

export default function HomeStatement() {
  return (
    <section aria-labelledby="statement-heading" className="section bg-white">
      <div className="container-x">
        <h2
          id="statement-heading"
          className="max-w-5xl text-2xl leading-[1.25] font-semibold tracking-[-0.025em] text-balance text-navy-950/55 md:text-[40px] md:leading-[1.15]"
        >
          Stop running your roofing business on{" "}
          <span className="text-navy-950">sticky notes, spreadsheets, and five different apps.</span>{" "}
          RoofX puts your <span className="text-brand-strong">leads</span>,{" "}
          <span className="text-brand-strong">jobs</span>, <span className="text-brand-strong">teams</span>, and{" "}
          <span className="text-brand-strong">cash</span> in one place.
        </h2>

        <ul className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
          {points.map(({ title, body }) => (
            <li key={title} className="border-t-2 border-navy-950 pt-5">
              <h3 className="text-lg font-bold text-navy-950">{title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--color-text-muted)]">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import { lifecycle } from "@/components/home/lifecycle";

export default function HomeJobTimeline() {
  return (
    <section
      aria-labelledby="job-timeline-heading"
      className="relative isolate bg-brand/5 px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="job-timeline-heading"
          className="mx-auto max-w-md text-center text-3xl font-extrabold tracking-[-0.04em] text-balance text-navy-950 sm:text-5xl"
        >
          Every step of the job,{" "}
          <span className="text-brand">in one place.</span>
        </h2>

        <ol className="mx-auto mt-12 grid max-w-xs gap-6 lg:max-w-none lg:grid-cols-7 lg:gap-0">
          {lifecycle.map(({ icon: Icon, label }, index) => {
            const last = index === lifecycle.length - 1;
            return (
              <li
                key={label}
                className="relative flex items-center gap-4 lg:flex-col lg:gap-3 lg:text-center"
              >
                {!last && (
                  <span
                    aria-hidden
                    className="job-flow absolute top-14 -bottom-6 left-7 w-0.5 lg:top-7 lg:-right-1/2 lg:bottom-auto lg:left-1/2 lg:h-0.5 lg:w-auto"
                  />
                )}
                <span
                  className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-lg shadow-resting ring-1 ${
                    last
                      ? "bg-brand text-navy-950 ring-brand"
                      : "bg-white text-navy-950 ring-navy-900/10"
                  }`}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <span className="flex items-baseline gap-2 lg:flex-col lg:items-center lg:gap-1">
                  <span className="text-sm font-bold text-navy-950">{label}</span>
                  <span className="font-mono text-xs text-navy-900/75">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

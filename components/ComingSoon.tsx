type ComingSoonProps = {
  pageName: string;
};

export default function ComingSoon({ pageName }: ComingSoonProps) {
  return (
    <main className="landing-page relative isolate grid min-h-screen place-items-center overflow-hidden px-6 py-16 text-[rgb(0,35,90)]">
      <section className="w-full max-w-2xl text-center">
        <h1 className="mt-6 text-[clamp(44px,9vw,76px)] leading-[1] font-extrabold tracking-[-.065em]">
          {pageName} <span className="text-[rgb(243,112,33)]">coming soon.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-[rgb(0,35,90)] sm:text-lg">
          We’re putting the finishing touches on the new GetRoofX experience.
          Check back soon.
        </p>
      </section>
    </main>
  );
}

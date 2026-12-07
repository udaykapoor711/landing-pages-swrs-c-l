import Image from "next/image";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Home() {
  const year = await getCurrentYear();

  return (
    <div className="landing-page relative isolate flex min-h-screen flex-col overflow-hidden text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(255,255,255,.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.055)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

      <header className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center justify-between py-[30px] max-[520px]:py-[22px]">
        <a className="inline-flex items-center" href="https://getroofx.com" aria-label="GetRoofX home">
          <Image src="/roofx-logo-white.svg" alt="RoofX" width={166} height={36} priority className="h-9 w-auto" />
        </a>
        <div className="text-[13px] font-bold uppercase tracking-[.08em] text-[#aeb9c8] max-[520px]:hidden">A better roof starts here</div>
      </header>

      <main className="mx-auto grid w-[min(1160px,calc(100%-48px))] flex-1 grid-cols-[1.05fr_.95fr] items-center gap-14 py-[46px] pb-[72px] max-[820px]:grid-cols-1 max-[820px]:gap-[22px] max-[820px]:py-[58px] max-[820px]:pb-[54px]">
        <section>
          <div className="mb-6 inline-flex items-center gap-[9px] text-xs font-extrabold uppercase tracking-[.16em] text-[#ffb184] before:h-0.5 before:w-[26px] before:bg-[#f47b35]">Something solid is on the way</div>
          <h1 className="m-0 max-w-[650px] text-[clamp(48px,6.5vw,82px)] leading-[.99] font-extrabold tracking-[-.065em] max-[520px]:text-[clamp(46px,14vw,66px)]">Your next roofing project starts <span className="text-[#f47b35]">here.</span></h1>
          <p className="mt-[27px] max-w-[520px] text-lg leading-[1.75] text-[#c0cad7] max-[520px]:text-base">We’re putting the finishing touches on the new GetRoofX experience. Soon, finding the right roofing solutions will be simpler, smoother, and just a few clicks away.</p>
          <div className="mt-[34px] inline-flex items-center gap-[10px] rounded-full border border-white/[.13] bg-white/[.055] px-4 py-3 text-[13px] font-semibold text-[#e5ebf2]"><span className="h-2 w-2 rounded-full bg-[#68d69b] shadow-[0_0_0_5px_rgba(104,214,155,.12)]" />Website launching soon</div>
        </section>

        <section aria-label="Illustration of a house with a roof" className="relative grid min-h-[430px] place-items-center max-[820px]:min-h-[350px] max-[520px]:min-h-[290px] before:absolute before:aspect-square before:w-[min(440px,90%)] before:rounded-full before:bg-[#f47b35]/10 before:blur-[2px]">
          <div className="relative w-full max-w-[490px] rotate-2 rounded-[26px] border border-white/[.15] bg-gradient-to-br from-white/[.12] to-white/[.035] p-[30px] shadow-[0_30px_90px_rgba(0,0,0,.28)] backdrop-blur-[14px] max-[820px]:w-[92%] max-[520px]:rounded-[20px] max-[520px]:p-[19px]">
            <svg className="block w-full drop-shadow-[0_18px_18px_rgba(0,0,0,.18)]" viewBox="0 0 520 340" fill="none" role="img" aria-label="Modern home illustration">
              <path d="M57 166 260 31l203 135" stroke="#F47B35" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/><path d="m89 151 171-113 171 113" stroke="#FFC19D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".8"/><path d="M104 151v151h312V151L260 47 104 151Z" fill="#E9EEF4"/><path d="M104 151 260 47l156 104" fill="#D5DEE8"/><path d="M213 302v-99c0-25 21-46 47-46s47 21 47 46v99" fill="#263B53"/><path d="M232 302v-97c0-15 12-27 28-27s28 12 28 27v97" stroke="#F47B35" strokeWidth="5"/><path d="M132 181h57v57h-57z" fill="#8AB6CC"/><path d="M132 209.5h57M160.5 181v57" stroke="#F7FAFC" strokeWidth="5"/><path d="M331 181h57v57h-57z" fill="#8AB6CC"/><path d="M331 209.5h57M359.5 181v57" stroke="#F7FAFC" strokeWidth="5"/><path d="M75 303h370" stroke="#8E9EAF" strokeWidth="8" strokeLinecap="round"/><path d="M56 303h408" stroke="#F47B35" strokeWidth="3" strokeLinecap="round" opacity=".8"/><path d="M260 31v-13" stroke="#F47B35" strokeWidth="8" strokeLinecap="round"/><path d="M260 18h43" stroke="#F47B35" strokeWidth="8" strokeLinecap="round"/>
            </svg>
            <div className="mt-[14px] flex items-center justify-between gap-4 border-t border-white/[.14] pt-[22px]">
              <div><div className="text-[15px] font-bold">Built around better roofing</div><div className="mt-[5px] text-xs text-[#aeb9c8]">The new GetRoofX website is almost ready</div></div>
              <div aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-[#f47b35]/[.14] text-[#f47b35]"><svg className="size-[23px]" viewBox="0 0 24 24" fill="none"><path d="m3 11 9-7 9 7M5.5 10v10h13V10M9 20v-6h6v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
            </div>
          </div>
          <div className="absolute top-[38px] right-[-18px] rotate-[-4deg] rounded-[13px] bg-white px-4 py-[13px] text-xs font-extrabold text-[#101b2b] shadow-[0_14px_35px_rgba(0,0,0,.2)] max-[820px]:right-[-5px]">ROOFING, REIMAGINED</div>
        </section>
      </main>

      <footer className="mx-auto flex w-[min(1160px,calc(100%-48px))] justify-between gap-4 border-t border-white/[.12] py-[22px] pb-7 text-xs text-[#8f9cad] max-[520px]:flex-col">
        <span>© {year} GetRoofX. All rights reserved.</span>
        <a className="text-[#c7d0dc] no-underline transition-colors hover:text-[#f47b35]" href="https://getroofx.com">getroofx.com</a>
      </footer>
    </div>
  );
}

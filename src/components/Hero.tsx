import { business } from "@/lib/data";
import HeroPizza from "./hero/HeroPizza";
import OpenStatus from "./OpenStatus";
import Wordmark from "./Wordmark";
import { Confirm, Placeholder } from "./Confirm";

export default function Hero() {
  return (
    <section id="acasa" className="grain relative min-h-[100svh] overflow-hidden bg-box">
      {/* header */}
      <header className="relative z-20 flex items-start justify-between gap-4 px-4 pt-4 md:px-10 md:pt-7">
        <a href="#acasa" aria-label="La Grasu' Pucioasa, sus" className="flex items-start gap-2">
          <Wordmark />
          <span className="hidden sm:inline-flex">
            <Placeholder>logo oficial</Placeholder>
          </span>
        </a>
        <div className="flex flex-col items-end gap-2 text-right md:flex-row md:items-center md:gap-6">
          <OpenStatus />
          <a
            href={business.phoneHref}
            className="hidden font-display text-xl text-rosu underline decoration-cascaval decoration-4 underline-offset-4 hover:decoration-rosu md:inline"
          >
            {business.phoneDisplay}
          </a>
        </div>
      </header>

      {/* the pizza bleeds off the right edge; the headline sits low-left */}
      <div
        aria-hidden={false}
        className="pointer-events-none absolute right-[-34vw] top-[-7svh] z-0 aspect-square w-[108vw] md:right-[-16vw] md:top-[-4svh] md:w-[min(82vw,980px)] lg:right-[-14vw] lg:top-[-6svh] lg:w-[min(74vw,980px)]"
      >
        <HeroPizza triggerId="acasa" />
      </div>

      {/* marker note pointing at the rim */}
      <p
        aria-hidden
        className="absolute right-[6vw] top-[60svh] z-10 hidden rotate-[-6deg] font-marker text-3xl text-rosu md:block lg:right-[30vw] lg:top-[66svh]"
      >
        aici e cașcavalul
        <svg viewBox="0 0 120 60" className="ml-2 inline h-10 w-20 -translate-y-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M4 50 C 40 52, 80 40, 108 10" />
          <path d="M92 10 L 110 8 L 106 26" />
        </svg>
      </p>

      <div className="relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-end px-4 pb-28 md:px-10 md:pb-14">
        <p className="mb-3 w-fit bg-box/80 pr-2 font-marker text-2xl text-jar/80 md:bg-transparent md:text-3xl">Pucioasa, {business.landmark}</p>
        <h1 className="font-display text-[clamp(3.3rem,13vw,10.5rem)] leading-[0.84] text-jar">
          Nimic
          <br />
          nu rămâne
          <br />
          în <span className="text-rosu">cutie.</span>
        </h1>

        <div className="mt-7 flex max-w-2xl flex-col gap-6 md:flex-row md:items-end md:gap-10">
          <p className="max-w-[34ch] text-lg leading-snug text-jar/85 md:text-xl">
            Marginea vine umplută cu cașcaval, așa că nu mai rămân colțuri de pâine pe fundul cutiei. 750 de grame de pizza,
            pe vatră cu lemne <Confirm />.
          </p>
          <div className="flex shrink-0 flex-col items-start gap-2">
            <a
              href={business.phoneHref}
              className="group inline-flex items-center gap-3 rounded-full bg-rosu px-6 py-4 font-display text-xl text-box shadow-[0_6px_0_#8e221d] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#8e221d]"
            >
              <PhoneIcon />
              Sună și comandă
            </a>
            <a href="#meniu" className="pl-2 text-sm font-semibold text-jar/70 underline underline-offset-4 hover:text-rosu">
              sau vezi întâi meniul
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhoneIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
    </svg>
  );
}

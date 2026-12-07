import { business, otherLocations } from "@/lib/data";
import OpenStatus from "./OpenStatus";
import WeekHours from "./WeekHours";
import MapEmbed from "./MapEmbed";
import { Confirm } from "./Confirm";
import { PhoneIcon } from "./Hero";

export default function Visit() {
  return (
    <section id="vino" className="cv-auto relative bg-rosu text-box" aria-labelledby="vino-title">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-4 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-6">
          <p className="font-marker text-2xl text-cascaval md:text-3xl">{business.landmark}</p>
          <h2 id="vino-title" className="font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.88]">
            Strada Florin Popescu 5
          </h2>
          <p className="mt-2 text-lg text-box/90">{business.postal}</p>

          <a
            href={business.phoneHref}
            className="mt-10 inline-flex items-center gap-4 whitespace-nowrap font-display text-[clamp(2.1rem,5.6vw,4.8rem)] leading-none text-box underline decoration-cascaval decoration-[6px] underline-offset-[10px] hover:decoration-box"
          >
            <PhoneIcon className="size-[0.7em]" />
            {business.phoneDisplay}
          </a>

          <div className="mt-10 rounded-lg bg-box p-6 text-jar">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-2xl">Program</h3>
              <OpenStatus />
            </div>
            <WeekHours />
            <p className="mt-3 text-xs text-jar/60">
              Program după Google Maps <Confirm />
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={business.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-jar px-5 py-3 font-bold text-box hover:bg-black"
            >
              Indicații până la noi
            </a>
            <a
              href={business.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-box px-5 py-3 font-bold hover:bg-box hover:text-rosu"
            >
              Facebook
            </a>
          </div>
          <p className="mt-4 text-sm text-box/90">Plată cu cardul sau contactless, parcare gratuită pe stradă.</p>
        </div>

        <div className="md:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border-4 border-jar bg-jar sm:aspect-[4/3] md:aspect-[4/5]">
            <MapEmbed />
          </div>

          <div className="mt-10">
            <p className="font-marker text-2xl text-cascaval">nu ești în Pucioasa?</p>
            <h3 className="font-display text-3xl">Mai e un Grasu&rsquo;</h3>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {otherLocations.map((l) => (
                <li key={l.town} className="rounded-lg border-2 border-box/60 p-5">
                  <p className="font-display text-2xl">{l.town}</p>
                  <p className="text-sm text-box/90">{l.address}</p>
                  <a href={l.phoneHref} className="mt-2 inline-block font-bold underline underline-offset-4">
                    {l.phoneDisplay}
                  </a>
                  <p className="mt-1 font-marker text-xl text-box">{l.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

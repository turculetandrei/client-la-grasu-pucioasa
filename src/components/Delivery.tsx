import Image from "next/image";
import { business } from "@/lib/data";
import { Confirm } from "./Confirm";

const FLOW = [
  { t: "Suni", d: `${business.phoneDisplay}. Zici ce vrei, unde stai, și dacă vrei marginea umplută (vrei).` },
  { t: "Intră pe vatră", d: "Aluatul se întinde când suni, nu dimineața." },
  { t: "Pleacă în geantă termică", d: "Caldă din cuptor, caldă la ușă." },
  { t: "Plătești la ușă", d: "Cash sau card." },
];

const PROMISES = [
  { t: "Geantă termică, la fiecare comandă", c: true },
  { t: "Livrare gratuită în Pucioasa, de la 30 de lei", c: true },
  { t: "De obicei 30–45 de minute", c: true },
  { t: "A venit arsă sau rece? Suni și o refacem", c: true },
];

export default function Delivery() {
  return (
    <section id="livrare" className="grain cv-auto relative overflow-hidden bg-box" aria-labelledby="livrare-title">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-4 py-20 md:grid-cols-12 md:px-10 md:py-28">
        <div className="md:col-span-7">
          <p className="mb-4 font-marker text-2xl text-rosu md:mb-6 md:text-3xl">recordul, pus pe Google de un client</p>
          <h2 id="livrare-title" className="font-display leading-[0.8]">
            <span className="block text-[clamp(8rem,30vw,22rem)] leading-[0.9] text-rosu">19</span>
            <span className="block text-[clamp(2.2rem,6vw,4.5rem)]">minute până la ușă.</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-snug text-jar/85 md:text-xl">
            Într-o miercuri seara, de la telefon la ușă. Nu promitem 19 minute de fiecare dată; promitem ce scrie mai jos. Și să răspundem politicos la
            telefon.
          </p>

          <ul className="mt-10 space-y-3">
            {PROMISES.map((p) => (
              <li key={p.t} className="flex flex-wrap items-center gap-x-3 gap-y-1 border-l-4 border-rosu pl-4 text-lg font-semibold md:text-xl">
                {p.t}
                {p.c && <Confirm />}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5">
          <figure className="relative mb-10 rotate-[-2deg] bg-white p-3 pb-10 shadow-[0_18px_40px_rgb(36_21_13/0.22)]">
            <Image src="/photos/pizza-cutie.webp" alt="Pizza La Grasu' livrată în cutie, tăiată în felii" width={900} height={902} sizes="(min-width: 768px) 35vw, 90vw" className="aspect-square w-full object-cover" />
            <figcaption className="absolute bottom-2 left-4 font-marker text-xl">așa ajunge. poză de client.</figcaption>
          </figure>

          <h3 className="font-display text-3xl">Cum merge</h3>
          <ol className="mt-5 space-y-5">
            {FLOW.map((f, i) => (
              <li key={f.t} className="grid grid-cols-[2.5rem_1fr] gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-jar font-display text-lg text-box" aria-hidden>
                  {i + 1}
                </span>
                <span>
                  <span className="block text-lg font-bold">{f.t}</span>
                  <span className="block text-jar/75">
                    {f.d} {i >= 1 ? <Confirm /> : null}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-md border-2 border-dashed border-jar/40 p-4 text-sm text-jar/80">
            Nu suntem pe Glovo, Wolt sau Bolt. Comanzi direct la noi, fără comisioane de aplicație. Dacă apar pe vreo platformă, linkurile vin aici{" "}
            <Confirm />.
          </p>
        </div>
      </div>
    </section>
  );
}

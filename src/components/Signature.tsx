import Image from "next/image";
import { business, pizzas } from "@/lib/data";
import { Placeholder } from "./Confirm";
import { PhoneIcon } from "./Hero";

export default function Signature() {
  const laGrasu = pizzas.find((p) => p.id === "la-grasu")!;
  return (
    <section id="la-grasu" className="relative overflow-hidden bg-rosu text-box" aria-labelledby="la-grasu-title">
      {/* oversized name, drifts sideways as you scroll */}
      <h2 id="la-grasu-title" className="px-4 pt-10 text-center font-display whitespace-nowrap text-[clamp(4rem,19vw,19rem)] leading-[0.8] text-box md:pt-14">
        La Grasu
      </h2>

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-4 pb-20 pt-8 md:grid-cols-12 md:px-10 md:pb-28">
        <div className="md:col-span-6 lg:col-span-5">
          <p className="font-marker text-3xl text-cascaval">pizza casei</p>
          <p className="mt-3 text-2xl leading-snug md:text-3xl">
            Pizza care poartă numele casei. Șuncă, salam, mozzarella din belșug și marginea umplută. Se împarte la doi.{" "}
            <span className="font-marker text-[1.15em] text-cascaval">Teoretic.</span>
          </p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Ingrediente La Grasu">
            {laGrasu.ingredients.map((i) => (
              <li key={i.name} className="rounded-full border-2 border-box/70 px-4 py-1.5 text-base font-semibold">
                {i.name}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-box/90">
            Rețeta completă, gramajul și prețul vin de la Grasu&rsquo; <Placeholder>rețetă + preț</Placeholder>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-3 rounded-full bg-box px-6 py-4 font-display text-xl text-rosu shadow-[0_6px_0_#24150d] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#24150d]"
            >
              <PhoneIcon />
              Vreau o La Grasu
            </a>
            <span className="font-display text-4xl">
              <Placeholder>preț</Placeholder> <span className="text-2xl">lei</span>
            </span>
          </div>
        </div>

        <div className="relative md:col-span-6 lg:col-span-6 lg:col-start-7">
          <figure className="relative ml-auto w-[88%] rotate-[2.5deg] bg-box p-3 pb-12 text-jar shadow-[0_24px_50px_rgb(36_21_13/0.35)] md:w-[78%]">
            <Image
              src="/photos/pizza-sunca.webp"
              alt="Pizza de la La Grasu' Pucioasa, cu marginea pufoasă, pe o masă din pizzerie"
              width={900}
              height={1200}
              sizes="(min-width: 768px) 40vw, 85vw"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="absolute bottom-3 left-4 font-marker text-xl">poză de client, Google Maps · Pucioasa</figcaption>
          </figure>

          <blockquote className="relative -mt-16 mr-auto w-[92%] -rotate-[1.5deg] bg-cascaval p-6 text-jar shadow-[0_14px_30px_rgb(36_21_13/0.3)] md:w-[80%]">
            <p className="text-lg font-semibold leading-snug md:text-xl">
              &ldquo;The mozzarella-filled crust is great, thanks to it you&apos;ll be happy to eat the whole pizza, leaving no parts behind.&rdquo;
            </p>
            <footer className="mt-3 text-sm font-semibold">— Zaz Z., recenzie Google (în original, în engleză)</footer>
          </blockquote>

          <aside className="mt-10 max-w-md md:ml-8">
            <p className="font-marker text-2xl text-cascaval">despre Tibi</p>
            <p className="mt-1 text-lg leading-snug">
              Pizzerul nostru. Un client a sunat la pizzerie doar ca să întrebe cine a făcut pizza aia.
            </p>
            <p className="mt-2 text-base text-box/90">
              &bdquo;pizzerul Tibi a facut o pizza excelentă&rdquo; — Dragomir Edward, Google
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

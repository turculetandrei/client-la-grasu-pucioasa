import Image from "next/image";
import { Confirm } from "./Confirm";

/* Cross-section of the pizza edge: dough folded over 150 g of cheese, fresh out of the wood fire. */
const DOUGH_WRAPPED = "M380 330 C 460 330 530 330 600 330 C 690 330 690 202 600 202 C 556 202 534 226 542 262";

const STEPS = [
  { title: "Întindem palina", body: "380 de grame de aluat. Gros și pufos din oficiu; dacă îl vrei subțire, zi la telefon." },
  { title: "Punem cașcavalul pe margine", body: "150 de grame, pe toată circumferința. Da, am cântărit. E scris în meniu." },
  { title: "Împăturim", body: "Marginea se închide peste cașcaval ca o plapumă. De-aia e grasă. De-aia se cheamă așa." },
  { title: "Pe vatră", body: "La foc de lemne. Cașcavalul se topește înăuntru, nu pe tavă." },
];

export default function CrustStory() {
  return (
    <section id="marginea" className="relative bg-jar text-box" aria-labelledby="marginea-title">
      <div className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-4 py-16 md:px-10">
        {/* real oven photo from the Pucioasa listing */}
        <div className="absolute inset-0">
          <Image src="/photos/cuptor-lemne.webp" alt="" fill sizes="100vw" className="object-cover opacity-35 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-jar via-jar/70 to-jar/40" />
        </div>

        <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="font-marker text-2xl text-cascaval md:text-3xl">marginea</p>
            <h2 id="marginea-title" className="font-display text-[clamp(2.4rem,6vw,5rem)] leading-[0.9]">
              Partea pe care
              <br />o lăsai în cutie.
            </h2>

            <ol className="mt-6 space-y-3 md:mt-10 md:space-y-5">
              {STEPS.map((s, i) => (
                <li key={s.title} className={`flex gap-4 ${i === STEPS.length - 1 ? "" : "opacity-60"}`}>
                  <span className="font-display text-2xl text-foc md:text-3xl" aria-hidden>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block text-lg font-bold md:text-xl">{s.title}</span>
                    <span className="block text-sm leading-snug text-box/90 md:text-base">
                      {s.body}
                      {i === 3 && (
                        <>
                          {" "}
                          <Confirm />
                        </>
                      )}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative order-first md:order-none md:col-span-7">
            <svg viewBox="350 150 490 235" className="w-full overflow-visible" role="img" aria-label="Secțiune prin margine: aluatul se împăturește peste 150 de grame de cașcaval și intră în cuptor">
              <defs>
                <radialGradient id="fireGlow" cx="50%" cy="100%" r="70%">
                  <stop offset="0" stopColor="#f07a2b" stopOpacity="0.9" />
                  <stop offset="0.5" stopColor="#f07a2b" stopOpacity="0.25" />
                  <stop offset="1" stopColor="#f07a2b" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect x="300" y="200" width="560" height="260" fill="url(#fireGlow)" />
              {/* sauce + cheese layer on the base */}
              <g>
                <rect x="380" y="305" width="190" height="7" rx="3" fill="#c8432b" />
                <rect x="380" y="297" width="185" height="9" rx="4" fill="#f4c43f" />
              </g>
              {/* the cheese log */}
              <g>
                <circle cx="600" cy="266" r="40" fill="#f7d34e" />
                <circle cx="588" cy="254" r="12" fill="#fff1b3" opacity="0.8" />
              </g>
              {/* the dough, drawn as a fat stroke */}
              <path d={DOUGH_WRAPPED} fill="none" stroke="#c98238" strokeWidth="38" strokeLinecap="round" />
              {/* wood-fire char spots */}
              <g fill="#4a2a14">
                <circle cx="652" cy="236" r="5" />
                <circle cx="668" cy="282" r="4" />
                <circle cx="620" cy="206" r="3.5" />
                <circle cx="470" cy="345" r="4" />
              </g>
              <text className="font-display" x="690" y="190" fill="#f4c43f" fontSize="40">
                150 g
              </text>
            </svg>

            <p className="mt-2 text-right font-display text-[clamp(1.6rem,4vw,3rem)] leading-none text-cascaval">
              Margine de cașcaval: +7 lei
              <span className="mt-2 block font-marker text-2xl text-box/90">cea mai bună investiție din Pucioasa</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

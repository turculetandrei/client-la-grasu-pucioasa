import { business, reviews } from "@/lib/data";

function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5 text-foc" role="img" aria-label={`${n} din 5 stele`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={`size-4 ${i < n ? "" : "opacity-25"}`} fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L1.4 7.8l6-.7z" />
        </svg>
      ))}
    </span>
  );
}

const TILT = ["rotate-[-1.2deg]", "rotate-[0.8deg]", "rotate-[-0.4deg]", "rotate-[1.4deg]", "rotate-[-0.9deg]", "rotate-[0.5deg]", "rotate-[-1.6deg]"];

export default function Reviews() {
  return (
    <section id="recenzii" className="cv-auto relative bg-crem text-jar" aria-labelledby="recenzii-title">
      <div className="mx-auto max-w-[1400px] px-4 py-20 md:px-10 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="recenzii-title" className="font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.88]">
            Ce zic oamenii.
            <br />
            <span className="text-rosu">Cuvânt cu cuvânt.</span>
          </h2>
          <div className="md:text-right">
            <p className="font-display text-6xl leading-none">
              {business.googleRating.toString().replace(".", ",")}
              <span className="text-2xl"> / 5</span>
            </p>
            <p className="mt-1 text-sm font-semibold">{business.googleReviews} de recenzii pe Google</p>
            <a href={business.reviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-bold text-rosu underline underline-offset-4">
              Citește-le pe toate, și pe cele rele
            </a>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-sm text-jar/70">
          Copiate exact de pe Google, cu tot cu greșeli și emoji. Notițele roșii de mână sunt ale noastre.
        </p>

        <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
          {reviews.map((r, i) => (
            <li key={r.author} className={`break-inside-avoid ${TILT[i % TILT.length]}`}>
              <figure className="relative bg-box p-6 shadow-[0_10px_24px_rgb(36_21_13/0.14)]">
                <div className="flex items-center justify-between gap-3">
                  <Stars n={r.stars} />
                  <span className="text-xs font-semibold text-jar/60">{r.when} · Google</span>
                </div>
                <blockquote className="mt-3 whitespace-pre-line text-[1.05rem] leading-snug" lang={r.lang ?? "ro"}>
                  {r.text}
                </blockquote>
                <figcaption className="mt-4 text-sm font-bold">
                  {r.author}
                  {r.lang === "en" && <span className="font-normal text-jar/60"> · scrisă în engleză</span>}
                </figcaption>
                {r.reply && (
                  <p className="mt-3 font-marker text-2xl leading-tight text-rosu" aria-label={`Notița noastră: ${r.reply}`}>
                    ↳ {r.reply}
                  </p>
                )}
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

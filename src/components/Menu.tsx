"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { business, extras, pizzas, sauces, type Pizza } from "@/lib/data";
import { Confirm, Placeholder } from "./Confirm";

type Tab = "pizza" | "extra" | "sosuri";
const TABS: { id: Tab; label: string }[] = [
  { id: "pizza", label: "Pizza" },
  { id: "extra", label: "Extra pe pizza" },
  { id: "sosuri", label: "Sosuri" },
];
const FILTERS = ["toate", "fără carne", "iute", "de post"] as const;

/* A grams breakdown: the honest way to show how "grasă" each pizza is. */
const PART_COLORS: Record<string, string> = {
  palină: "#e9c48a",
  "sos de roșii": "#c8432b",
  mozzarella: "#f4c43f",
  "cașcaval vegetal": "#f1d77e",
};
function partColor(name: string, i: number) {
  return PART_COLORS[name] ?? ["#8f2418", "#e7a59b", "#6d7b3a", "#a97c4c", "#3b2a20", "#d8743a"][i % 6];
}

function Composition({ pizza }: { pizza: Pizza }) {
  const parts = pizza.ingredients.filter((i) => i.grams);
  const total = parts.reduce((s, i) => s + (i.grams ?? 0), 0);
  if (!total) return null;
  return (
    <div>
      <div className="flex h-5 w-full overflow-hidden rounded-full border-2 border-jar" role="img" aria-label={`Compoziție: ${parts.map((p) => `${p.name} ${p.grams} g`).join(", ")}`}>
        {parts.map((p, i) => (
          <span key={p.name} style={{ width: `${((p.grams ?? 0) / total) * 100}%`, background: partColor(p.name, i) }} className="h-full border-r border-jar/30 last:border-r-0" />
        ))}
      </div>
      <p className="mt-1.5 text-xs font-semibold text-jar/70">Grasu-metru: {total} g ingrediente din {pizza.weight} g</p>
    </div>
  );
}

function Ingredients({ pizza }: { pizza: Pizza }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {pizza.ingredients.map((i) => (
        <li key={i.name} className="rounded-full bg-box px-3 py-1 text-sm font-semibold text-jar">
          {i.name}
          {i.grams ? <span className="font-normal text-jar/60"> {i.grams} g</span> : null}
        </li>
      ))}
    </ul>
  );
}

function PizzaDetail({ pizza }: { pizza: Pizza }) {
  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-display text-4xl leading-none">{pizza.name}</h3>
        <span className="font-display text-3xl text-rosu">{pizza.price ? `${pizza.price} lei` : <Placeholder>preț</Placeholder>}</span>
      </div>
      <p className="text-sm font-semibold uppercase tracking-wider text-jar/70">
        {pizza.weight ? `${pizza.weight} g · o mărime, una mare` : <Placeholder>gramaj</Placeholder>}
      </p>
      <Ingredients pizza={pizza} />
      <Composition pizza={pizza} />
      <p className="font-marker text-2xl text-rosu">+ margine de cașcaval, 7 lei. Zic doar.</p>
    </div>
  );
}

export default function Menu() {
  const [tab, setTab] = useState<Tab>("pizza");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("toate");
  const [open, setOpen] = useState<string | null>(null);
  const [preview, setPreview] = useState<string>("per-tutti");
  const baseId = useId();

  const list = pizzas.filter((p) => filter === "toate" || p.tags?.includes(filter));
  const previewPizza = pizzas.find((p) => p.id === preview) ?? pizzas[1];

  return (
    <section id="meniu" className="kraft cv-auto relative text-jar" aria-labelledby="meniu-title">
      <div className="mx-auto max-w-[1400px] px-4 py-20 md:px-10 md:py-28">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 id="meniu-title" className="font-display text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] md:col-span-7">
            Meniul
          </h2>
          <div className="md:col-span-5 md:pb-3">
            <p className="text-xl leading-snug">
              Toate pizzele au între 600 și 750 de grame. <span className="font-semibold">Nu e greșeală de tipar.</span>
            </p>
            <p className="mt-2 text-sm text-jar/75">
              Prețuri din meniul La Grasu&rsquo; <Confirm>de confirmat pt. Pucioasa</Confirm>
            </p>
          </div>
        </div>

        {/* tabs */}
        <div role="tablist" aria-label="Categorii meniu" className="mt-10 flex flex-wrap gap-2 border-b-2 border-jar/80 pb-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`${baseId}-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`${baseId}-panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2.5 text-base font-bold transition-colors ${
                tab === t.id ? "bg-jar text-box" : "bg-box/40 text-jar hover:bg-box/70"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${baseId}-panel-${tab}`} aria-labelledby={`${baseId}-tab-${tab}`} className="mt-8">
          <AnimatePresence mode="wait">
            {tab === "pizza" && (
              <motion.div key="pizza" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <div className="mb-6 flex flex-wrap items-center gap-2" aria-label="Filtre">
                  {FILTERS.map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      aria-pressed={filter === f}
                      className={`rounded-md border-2 border-jar px-3 py-1 text-sm font-semibold ${filter === f ? "bg-cascaval" : "bg-transparent hover:bg-box/40"}`}
                    >
                      {f}
                    </button>
                  ))}
                  <span className="ml-auto hidden font-marker text-xl lg:inline">trece cu mouse-ul peste o pizza</span>
                </div>

                <div className="grid gap-10 lg:grid-cols-12">
                  <ul className="lg:col-span-7">
                    {list.map((p) => {
                      const isOpen = open === p.id;
                      return (
                        <li key={p.id} className="border-b border-dashed border-jar/50">
                          <button
                            className={`group flex w-full items-baseline gap-3 py-4 text-left transition-colors md:px-2 ${preview === p.id ? "lg:bg-box/35" : ""}`}
                            aria-expanded={isOpen}
                            onClick={() => setOpen(isOpen ? null : p.id)}
                            onMouseEnter={() => setPreview(p.id)}
                            onFocus={() => setPreview(p.id)}
                          >
                            <span className="font-display text-2xl leading-tight md:text-3xl">{p.name}</span>
                            {p.tags?.map((t) => (
                              <span key={t} className="hidden rounded-full bg-jar px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-box sm:inline">
                                {t}
                              </span>
                            ))}
                            <span className="mx-1 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-jar/40" aria-hidden />
                            <span className="text-sm font-semibold text-jar/70">{p.weight ? `${p.weight} g` : ""}</span>
                            <span className="min-w-[4.5rem] text-right font-display text-2xl text-rosu">
                              {p.price ? `${p.price}` : <Placeholder>preț</Placeholder>}
                              {p.price ? <span className="text-base"> lei</span> : null}
                            </span>
                          </button>
                          {/* phones: inline accordion */}
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden lg:hidden"
                              >
                                <div className="space-y-3 pb-5">
                                  <Ingredients pizza={p} />
                                  <Composition pizza={p} />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>

                  {/* desktop: sticky preview, like the note taped inside the lid */}
                  <div className="hidden lg:col-span-5 lg:block">
                    <div className="sticky top-24 rotate-[-1deg] bg-box p-7 shadow-[0_18px_40px_rgb(36_21_13/0.25)]">
                      <AnimatePresence mode="wait">
                        <motion.div key={previewPizza.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                          <PizzaDetail pizza={previewPizza} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <p className="mt-8 text-base">
                  Mai sunt pizze pe prima pagină a meniului <Placeholder>meniu complet</Placeholder>. Blat subțire? Se poate, spune la{" "}
                  <a className="font-bold underline underline-offset-4" href={business.phoneHref}>
                    telefon
                  </a>
                  .
                </p>
              </motion.div>
            )}

            {tab === "extra" && (
              <motion.div key="extra" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <ExtraList items={extras} />
              </motion.div>
            )}
            {tab === "sosuri" && (
              <motion.div key="sosuri" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <ExtraList items={sauces} />
                <p className="mt-6 text-sm text-jar/75">
                  Băuturi și deserturi <Placeholder>lista de la proprietar</Placeholder>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function ExtraList({ items }: { items: typeof extras }) {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {items.map((e) => (
        <li
          key={e.name}
          className={`flex items-baseline gap-3 border-b border-dashed border-jar/50 py-3.5 ${e.star ? "md:col-span-2 -mx-3 mb-3 rounded-md border-none bg-cascaval px-3 py-5" : ""}`}
        >
          <span className={e.star ? "font-display text-2xl md:text-4xl" : "text-lg font-semibold"}>{e.name}</span>
          {e.star && <span className="hidden font-marker text-2xl md:inline">← asta e marginea umplută</span>}
          <span className="mx-1 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-jar/40" aria-hidden />
          <span className="text-sm font-semibold text-jar/70">{e.grams} g</span>
          <span className="min-w-[4rem] text-right font-display text-xl text-rosu md:text-2xl">{e.price} lei</span>
        </li>
      ))}
    </ul>
  );
}

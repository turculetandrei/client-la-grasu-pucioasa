"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { business } from "@/lib/data";
import OpenStatus from "./OpenStatus";
import { PhoneIcon } from "./Hero";

/** Mobile: always-on bottom bar. Desktop: a fat red button once the hero is behind you. */
export default function StickyOrder() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("acasa");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.15 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <>
      {/* phones */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-jar bg-box px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 leading-tight">
            <OpenStatus showDetail={false} />
            <p className="truncate text-xs text-jar/70">{business.phoneDisplay} · livrare în Pucioasa</p>
          </div>
          <a
            href={business.phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-rosu px-5 py-3 font-display text-lg text-box shadow-[0_4px_0_#8e221d] active:translate-y-0.5 active:shadow-[0_1px_0_#8e221d]"
          >
            <PhoneIcon className="size-4" />
            Comandă acum
          </a>
        </div>
      </div>

      {/* desktop */}
      <AnimatePresence>
        {pastHero && (
          <motion.a
            href={business.phoneHref}
            initial={{ y: 120, rotate: -8 }}
            animate={{ y: 0, rotate: -3 }}
            exit={{ y: 120, rotate: -8 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="fixed bottom-7 right-7 z-50 hidden items-center gap-3 rounded-full bg-rosu py-4 pl-5 pr-7 text-box shadow-[0_8px_0_#8e221d,0_18px_40px_rgb(36_21_13/0.35)] hover:rotate-0 md:flex"
          >
            <span className="grid size-10 place-items-center rounded-full bg-box text-rosu">
              <PhoneIcon />
            </span>
            <span className="leading-none">
              <span className="block font-display text-xl">Comandă acum</span>
              <span className="mt-1 block text-sm font-semibold opacity-85">{business.phoneDisplay}</span>
            </span>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { business } from "@/lib/data";

/** Google's embed pulls ~170 KB of JS; only mount it when the visitor gets close. */
export default function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {show ? (
        <iframe
          title="Harta: La Grasu' Pucioasa, Strada Florin Popescu 5"
          src={business.mapEmbed}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full grayscale-[35%] sepia-[20%]"
        />
      ) : (
        <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="grid size-full place-items-center font-display text-2xl text-box">
          Vezi pe hartă
        </a>
      )}
    </div>
  );
}

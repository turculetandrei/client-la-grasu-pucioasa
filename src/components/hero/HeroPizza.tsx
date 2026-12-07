"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import PizzaFallback, { FALLBACK_SLICE_DIR } from "./PizzaFallback";
import { onFirstInteraction, whenIdle } from "@/lib/idle";
import { loadGsap } from "@/lib/gsap";

const PizzaScene = dynamic(() => import("../three/PizzaScene"), { ssr: false });

/** Called lazily (idle / first touch): creating a GL context is not free on phones. */
function canRun3D(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData || (nav.hardwareConcurrency ?? 4) < 4 || (nav.deviceMemory ?? 4) < 4) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Loads the WebGL pizza only when it's worth it:
 *  - desktop: after the page is idle
 *  - phones: after the first touch/scroll (so the first paint stays light)
 *  - never with reduced motion or on weak devices → static SVG pizza instead.
 */
export default function HeroPizza({ triggerId }: { triggerId: string }) {
  const progress = useRef(0);
  const slice = useRef<SVGGElement>(null);
  const [load3D, setLoad3D] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const go = () => canRun3D() && setLoad3D(true);

    if (window.matchMedia("(min-width: 768px)").matches) return whenIdle(go);

    const opts = { once: true, passive: true } as const;
    const events = ["touchstart", "scroll", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, go, opts));
    return () => events.forEach((e) => window.removeEventListener(e, go));
  }, []);

  // Scroll → progress (drives the 3D slice) and the SVG slice for the fallback.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let kill: (() => void) | undefined;
    const cancel = onFirstInteraction(async () => {
      const { ScrollTrigger } = await loadGsap();
      if (!alive) return;
      const st = ScrollTrigger.create({
      trigger: `#${triggerId}`,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
        if (slice.current) {
          const k = Math.min(1, self.progress * 1.4) * 70;
          slice.current.setAttribute("transform", `translate(${FALLBACK_SLICE_DIR.x * k} ${FALLBACK_SLICE_DIR.y * k + k * 0.2})`);
        }
      },
    });
      kill = () => st.kill();
    });
    return () => {
      alive = false;
      cancel();
      kill?.();
    };
  }, [triggerId]);

  return (
    <div className="relative size-full">
      <PizzaFallback
        ref={slice}
        className={`absolute inset-0 size-full transition-opacity duration-700 ${ready ? "opacity-0" : "opacity-100"}`}
      />
      {load3D && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <PizzaScene progress={progress} onReady={() => setReady(true)} />
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { onFirstInteraction } from "@/lib/idle";
import { loadGsap } from "@/lib/gsap";

/** Lenis drives the scroll, GSAP's ticker drives Lenis, so ScrollTrigger scrubs stay in sync.
 *  Both are fetched on the first scroll/touch, never during the first load. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let alive = true;
    let teardown: (() => void) | undefined;

    const cancel = onFirstInteraction(async () => {
      const [{ default: Lenis }, { gsap, ScrollTrigger }] = await Promise.all([import("lenis"), loadGsap()]);
      if (!alive) return;
      const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -72 } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      teardown = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => {
      alive = false;
      cancel();
      teardown?.();
    };
  }, []);

  return null;
}

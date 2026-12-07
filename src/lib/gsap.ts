/*
 * GSAP + ScrollTrigger, loaded on demand.
 *
 * Why not a static import: registering ScrollTrigger starts a permanent requestAnimationFrame
 * loop (GSAP's own workaround). On a throttled phone that loop alone costs seconds of
 * main-thread time before anyone scrolls. So nobody imports gsap at module scope; they call
 * loadGsap() from an interaction / proximity trigger instead.
 */
type GsapModules = {
  gsap: typeof import("gsap").gsap;
  ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;
};

let pending: Promise<GsapModules> | null = null;

export function loadGsap(): Promise<GsapModules> {
  pending ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([g, st]) => {
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  });
  return pending;
}

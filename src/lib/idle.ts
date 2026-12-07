/*
 * Scroll choreography is decoration: it must never compete with first paint or hydration.
 * These helpers postpone the setup until it's actually needed.
 */

/** Run `cb` once, on the visitor's first scroll / wheel / touch / key press. */
export function onFirstInteraction(cb: () => void): () => void {
  const events = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
  let done = false;
  const fire = () => {
    if (done) return;
    done = true;
    off();
    cb();
  };
  const off = () => events.forEach((e) => window.removeEventListener(e, fire));
  events.forEach((e) => window.addEventListener(e, fire, { passive: true }));
  // Already scrolled (e.g. reload mid-page): start right away.
  if (window.scrollY > 0) queueMicrotask(fire);
  return off;
}

/** Run `cb` once, when `el` comes within `margin` of the viewport. */
export function whenNear(el: Element, cb: () => void, margin = "100% 0px"): () => void {
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      cb();
    },
    { rootMargin: margin },
  );
  io.observe(el);
  return () => io.disconnect();
}

/** Run `cb` after load, when the main thread is idle. */
export function whenIdle(cb: () => void): () => void {
  let cancelled = false;
  let idleId: number | undefined;
  let timeoutId: number | undefined;

  const schedule = () => {
    if (cancelled) return;
    if (typeof window.requestIdleCallback === "function") idleId = window.requestIdleCallback(() => !cancelled && cb(), { timeout: 2000 });
    else timeoutId = setTimeout(() => !cancelled && cb(), 300) as unknown as number;
  };

  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener("load", schedule);
    if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
    if (timeoutId !== undefined) clearTimeout(timeoutId);
  };
}

/** `whenNear`, but only armed after the first interaction — for sections that start right below the hero. */
export function whenNearAfterInteraction(el: Element, cb: () => void, margin?: string): () => void {
  let stopNear: (() => void) | undefined;
  const stopFirst = onFirstInteraction(() => {
    stopNear = whenNear(el, cb, margin);
  });
  return () => {
    stopFirst();
    stopNear?.();
  };
}

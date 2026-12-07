import { forwardRef } from "react";

/* Static, zero-JS pizza in the same pose as the 3D one (top view, squashed for perspective).
   Used as the poster before WebGL loads, on low-end devices, and with reduced motion. */

const C = 200;
const RIM = 162;
const A1 = (12 * Math.PI) / 180; // slice from 12°…57° (points toward the viewer, right)
const A2 = (57 * Math.PI) / 180;
const pt = (a: number, r = RIM) => `${(C + Math.cos(a) * r).toFixed(1)} ${(C + Math.sin(a) * r).toFixed(1)}`;

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const toppings = (() => {
  const r = rng(9);
  return Array.from({ length: 34 }, (_, i) => {
    const rad = Math.sqrt(r()) * 128;
    const a = r() * Math.PI * 2;
    // Rounded so server and client render byte-identical attributes (no hydration drift).
    const round = (n: number) => Math.round(n * 10) / 10;
    return {
      kind: i % 3 === 0 ? "sunca" : i % 3 === 1 ? "salam" : "mozz",
      x: round(C + Math.cos(a) * rad),
      y: round(C + Math.sin(a) * rad),
      a,
      rot: Math.round(r() * 180),
    };
  });
})();
const inSlice = (a: number) => a > A1 + 0.05 && a < A2 - 0.05;
const nearCut = (a: number) => Math.abs(a - A1) < 0.12 || Math.abs(a - A2) < 0.12;

function Topping({ t }: { t: (typeof toppings)[number] }) {
  if (t.kind === "salam") return <circle cx={t.x} cy={t.y} r={14} fill="#a1271d" stroke="#7d1c15" strokeWidth={2} />;
  if (t.kind === "sunca")
    return <rect x={t.x - 13} y={t.y - 7} width={26} height={14} rx={4} fill="#e7a59b" transform={`rotate(${t.rot} ${t.x} ${t.y})`} />;
  return <ellipse cx={t.x} cy={t.y} rx={13} ry={10} fill="#fff3cf" opacity={0.95} />;
}

const PizzaFallback = forwardRef<SVGGElement, { className?: string }>(function PizzaFallback({ className }, sliceRef) {
  const main = toppings.filter((t) => !inSlice(t.a) && !nearCut(t.a));
  const slice = toppings.filter((t) => inSlice(t.a));
  return (
    <svg viewBox="0 0 400 400" className={className} role="img" aria-label="Pizza La Grasu cu marginea umplută; o felie se trage afară">
      <defs>
        <radialGradient id="cheese" cx="45%" cy="40%" r="70%">
          <stop offset="0" stopColor="#fde7a2" />
          <stop offset="0.6" stopColor="#f3cc5c" />
          <stop offset="1" stopColor="#d9a23a" />
        </radialGradient>
        <linearGradient id="crust" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0c27e" />
          <stop offset="0.55" stopColor="#d99a52" />
          <stop offset="1" stopColor="#a8652b" />
        </linearGradient>
      </defs>
      <g transform="translate(0 70) scale(1 0.66)">
        <ellipse cx={C} cy={C + 26} rx={182} ry={182} fill="#3b200f" opacity={0.18} />
        {/* main pizza (7/8) */}
        <path d={`M${C} ${C} L${pt(A2, 150)} A150 150 0 1 1 ${pt(A1, 150)} Z`} fill="url(#cheese)" />
        {main.map((t, i) => (
          <Topping key={i} t={t} />
        ))}
        <path d={`M${pt(A2)} A${RIM} ${RIM} 0 1 1 ${pt(A1)}`} fill="none" stroke="url(#crust)" strokeWidth={40} strokeLinecap="round" />
        <path d={`M${pt(A2, RIM - 6)} A${RIM - 6} ${RIM - 6} 0 1 1 ${pt(A1, RIM - 6)}`} fill="none" stroke="#fff0c8" strokeOpacity={0.35} strokeWidth={6} strokeDasharray="2 22" />
        {/* the slice */}
        <g ref={sliceRef}>
          <path d={`M${C} ${C} L${pt(A1, 150)} A150 150 0 0 1 ${pt(A2, 150)} Z`} fill="url(#cheese)" />
          {slice.map((t, i) => (
            <Topping key={i} t={t} />
          ))}
          <path d={`M${pt(A1)} A${RIM} ${RIM} 0 0 1 ${pt(A2)}`} fill="none" stroke="url(#crust)" strokeWidth={40} strokeLinecap="butt" />
          {/* stuffed cheese visible in the cut */}
          <circle cx={(C + Math.cos(A1) * RIM).toFixed(1)} cy={(C + Math.sin(A1) * RIM).toFixed(1)} r={12} fill="#f7d34e" />
          <circle cx={(C + Math.cos(A2) * RIM).toFixed(1)} cy={(C + Math.sin(A2) * RIM).toFixed(1)} r={12} fill="#f7d34e" />
        </g>
      </g>
    </svg>
  );
});

export default PizzaFallback;
export const FALLBACK_SLICE_DIR = { x: Math.cos((A1 + A2) / 2), y: Math.sin((A1 + A2) / 2) * 0.66 };

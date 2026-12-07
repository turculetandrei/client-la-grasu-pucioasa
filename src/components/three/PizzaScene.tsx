"use client";

import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, PerformanceMonitor, QuadraticBezierLine } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Geometry constants (world units). The rim is deliberately fat:      */
/* this is a stuffed crust, it's the whole point of the brand.         */
/* ------------------------------------------------------------------ */
const R = 2.1; // dough disc radius (hidden under the rim)
const RIM_R = 1.9; // rim centerline radius
const RIM_TUBE = 0.32;
const RIM_SQUASH = 0.72;
const BASE_H = 0.14;
const CHEESE_R = 1.92;
const CHEESE_H = 0.06;
const TOP_Y = BASE_H + CHEESE_H;
const RIM_Y = BASE_H + 0.05;

const SLICE = Math.PI / 4; // one slice = 1/8
const SLICE_MID = 0.42; // slice points toward camera-right
const SLICE_START = SLICE_MID - SLICE / 2;

const dir = (phi: number) => new THREE.Vector3(Math.sin(phi), 0, Math.cos(phi));

/* Deterministic PRNG so the pizza looks the same on every load. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ---------------------------- Textures ---------------------------- */
function makeCanvas(size: number, paint: (c: CanvasRenderingContext2D, s: number, r: () => number) => void, seed: number) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const ctx = cv.getContext("2d")!;
  paint(ctx, size, rng(seed));
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function blob(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

function useTextures() {
  return useMemo(() => {
    const cheese = makeCanvas(
      512,
      (c, s, r) => {
        c.fillStyle = "#f3cc5c";
        c.fillRect(0, 0, s, s);
        for (let i = 0; i < 70; i++) blob(c, r() * s, r() * s, 10 + r() * 46, "rgba(255,236,170,0.75)");
        for (let i = 0; i < 26; i++) blob(c, r() * s, r() * s, 6 + r() * 22, "rgba(200,67,43,0.45)"); // sauce peeking
        for (let i = 0; i < 90; i++) blob(c, r() * s, r() * s, 3 + r() * 12, "rgba(190,120,40,0.55)"); // browned spots
      },
      7,
    );
    const crust = makeCanvas(
      256,
      (c, s, r) => {
        c.fillStyle = "#e6b06a";
        c.fillRect(0, 0, s, s);
        for (let i = 0; i < 60; i++) blob(c, r() * s, r() * s, 6 + r() * 30, "rgba(176,104,42,0.55)");
        for (let i = 0; i < 26; i++) blob(c, r() * s, r() * s, 2 + r() * 8, "rgba(60,30,14,0.75)"); // wood-fire char
        for (let i = 0; i < 40; i++) blob(c, r() * s, r() * s, 2 + r() * 6, "rgba(255,226,170,0.6)"); // flour
      },
      11,
    );
    crust.wrapS = crust.wrapT = THREE.RepeatWrapping;
    crust.repeat.set(6, 1);
    // Cut face: dough at the bottom, sauce line, cheese on top.
    const cut = makeCanvas(
      128,
      (c, s) => {
        c.fillStyle = "#efcf93";
        c.fillRect(0, 0, s, s);
        c.fillStyle = "#c8432b";
        c.fillRect(0, s * 0.28, s, s * 0.06);
        c.fillStyle = "#f4c43f";
        c.fillRect(0, 0, s, s * 0.28);
      },
      3,
    );
    return { cheese, crust, cut };
  }, []);
}

/* --------------------------- Pizza parts --------------------------- */
type Tex = ReturnType<typeof useTextures>;

function Sector({ start, length, tex }: { start: number; length: number; tex: Tex }) {
  const doughSide = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d9a25e", roughness: 0.9 }), []);
  const cheeseTop = useMemo(() => new THREE.MeshStandardMaterial({ map: tex.cheese, roughness: 0.55, metalness: 0 }), [tex]);
  const cheeseSide = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f0c24a", roughness: 0.6 }), []);
  const crustMat = useMemo(() => {
    // keep crust spots the same size on the 1/8 slice and the 7/8 pizza
    const map = tex.crust.clone();
    map.repeat.set(Math.max(1, Math.round((7 * length) / (Math.PI * 2))), 1);
    map.needsUpdate = true;
    return new THREE.MeshStandardMaterial({ map, roughness: 0.85 });
  }, [tex, length]);
  const cutMat = useMemo(() => new THREE.MeshStandardMaterial({ map: tex.cut, roughness: 0.8, side: THREE.DoubleSide }), [tex]);

  const isFull = length >= Math.PI * 2 - 1e-3;
  const edges = isFull ? [] : [start, start + length];

  return (
    <group>
      {/* dough */}
      <mesh position={[0, BASE_H / 2, 0]} material={doughSide} castShadow receiveShadow>
        <cylinderGeometry args={[R, R - 0.04, BASE_H, 72, 1, false, start, length]} />
      </mesh>
      {/* cheese layer */}
      <mesh position={[0, BASE_H + CHEESE_H / 2, 0]} material={[cheeseSide, cheeseTop, cheeseSide]} receiveShadow>
        <cylinderGeometry args={[CHEESE_R, CHEESE_R, CHEESE_H, 72, 1, false, start, length]} />
      </mesh>
      {/* the stuffed rim */}
      <group rotation={[0, start - Math.PI / 2, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, RIM_Y, 0]} scale={[1, 1, RIM_SQUASH]} material={crustMat} castShadow>
          <torusGeometry args={[RIM_R, RIM_TUBE, 18, 96, length]} />
        </mesh>
      </group>
      {/* cut faces: show the layers, and the cheese inside the rim */}
      {edges.map((phi) => {
        const d = dir(phi);
        const beta = phi + Math.PI / 2;
        return (
          <group key={phi}>
            <mesh position={[d.x * (CHEESE_R / 2), TOP_Y / 2, d.z * (CHEESE_R / 2)]} rotation={[0, beta, 0]} material={cutMat}>
              <planeGeometry args={[CHEESE_R, TOP_Y]} />
            </mesh>
            <mesh position={[d.x * RIM_R, RIM_Y, d.z * RIM_R]} rotation={[0, beta, 0]} scale={[1, RIM_SQUASH, 1]} material={crustMat}>
              <circleGeometry args={[RIM_TUBE, 24]} />
            </mesh>
            <mesh
              position={[d.x * RIM_R, RIM_Y, d.z * RIM_R]}
              rotation={[0, beta, 0]}
              scale={[1, RIM_SQUASH, 1]}
              renderOrder={2}
            >
              <circleGeometry args={[RIM_TUBE * 0.72, 24]} />
              <meshStandardMaterial color="#f7d34e" roughness={0.4} side={THREE.DoubleSide} polygonOffset polygonOffsetFactor={-2} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

type Topping = { kind: "salam" | "sunca" | "mozz"; x: number; z: number; rot: number; s: number; phi: number };

function useToppings() {
  return useMemo(() => {
    const r = rng(42);
    const out: Topping[] = [];
    const place = (kind: Topping["kind"], n: number, maxR: number) => {
      for (let i = 0; i < n; i++) {
        const rad = Math.sqrt(r()) * maxR;
        const phi = r() * Math.PI * 2;
        out.push({ kind, x: Math.sin(phi) * rad, z: Math.cos(phi) * rad, rot: r() * Math.PI, s: 0.8 + r() * 0.4, phi });
      }
    };
    place("salam", 16, 1.6);
    place("sunca", 14, 1.65);
    place("mozz", 18, 1.7);
    return out;
  }, []);
}

const inSlice = (phi: number) => {
  let a = (phi - SLICE_START) % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  return a > 0.06 && a < SLICE - 0.06;
};
const nearCut = (phi: number) => {
  let a = (phi - SLICE_START) % (Math.PI * 2);
  if (a < 0) a += Math.PI * 2;
  return a < 0.1 || (a > SLICE - 0.1 && a < SLICE + 0.1) || a > Math.PI * 2 - 0.1;
};

function Toppings({ items }: { items: Topping[] }) {
  const salam = useMemo(() => new THREE.MeshStandardMaterial({ color: "#8f2418", roughness: 0.5 }), []);
  const sunca = useMemo(() => new THREE.MeshStandardMaterial({ color: "#e7a59b", roughness: 0.7 }), []);
  const mozz = useMemo(() => new THREE.MeshStandardMaterial({ color: "#fbe3a0", roughness: 0.35, transparent: true, opacity: 0.9 }), []);
  return (
    <group>
      {items.map((t, i) => {
        if (t.kind === "salam")
          return (
            <mesh key={i} position={[t.x, TOP_Y + 0.012, t.z]} rotation={[0, t.rot, 0]} scale={t.s} material={salam} castShadow>
              <cylinderGeometry args={[0.22, 0.22, 0.03, 20]} />
            </mesh>
          );
        if (t.kind === "sunca")
          return (
            <mesh key={i} position={[t.x, TOP_Y + 0.02, t.z]} rotation={[0.08, t.rot, -0.06]} scale={t.s} material={sunca}>
              <boxGeometry args={[0.34, 0.025, 0.2]} />
            </mesh>
          );
        return (
          <mesh key={i} position={[t.x, TOP_Y + 0.01, t.z]} scale={[t.s * 0.17, 0.03, t.s * 0.14]} material={mozz}>
            <sphereGeometry args={[1, 14, 10]} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ----------------------------- Strings ----------------------------- */
const STRINGS = [
  { edge: 0, r: 0.7, breakAt: 0.55 },
  { edge: 0, r: 1.25, breakAt: 0.8 },
  { edge: 1, r: 0.55, breakAt: 0.65 },
  { edge: 1, r: 1.05, breakAt: 0.92 },
  { edge: 1, r: 1.6, breakAt: 0.45 },
  { edge: 0, r: 1.75, breakAt: 1.1 },
];

/* ------------------------------ Pizza ------------------------------ */
function Pizza({ progress }: { progress: RefObject<number> }) {
  const tex = useTextures();
  const toppings = useToppings();
  const root = useRef<THREE.Group>(null);
  const slice = useRef<THREE.Group>(null);
  // drei's line type isn't exported cleanly; we only use setPoints + visibility.
  const lines = useRef<({ setPoints: (a: THREE.Vector3, b: THREE.Vector3, m: THREE.Vector3) => void; visible: boolean } | null)[]>([]);
  const eased = useRef(0);
  const tmpA = useMemo(() => new THREE.Vector3(), []);
  const tmpB = useMemo(() => new THREE.Vector3(), []);
  const tmpM = useMemo(() => new THREE.Vector3(), []);
  const mid = dir(SLICE_MID);

  useFrame((_, dt) => {
    const target = progress.current ?? 0;
    eased.current += (target - eased.current) * Math.min(1, dt * 6);
    const p = eased.current;

    if (root.current) {
      // the pizza itself stays put; only the slice moves
      root.current.rotation.y = -0.15;
    }
    if (slice.current) {
      const pull = THREE.MathUtils.smoothstep(p, 0.02, 0.9);
      slice.current.position.set(mid.x * pull * 1.9, pull * 0.55, mid.z * pull * 1.9);
      slice.current.rotation.set(-pull * 0.18 * Math.cos(SLICE_MID), 0, pull * 0.18 * Math.sin(SLICE_MID));
      slice.current.updateMatrix();
    }

    // cheese strings: from the pizza's cut edge to the slice's matching edge
    STRINGS.forEach((s, i) => {
      const line = lines.current[i];
      if (!line || !slice.current) return;
      const visible = p > 0.04 && p < s.breakAt;
      line.visible = visible;
      if (!visible) return;
      const phi = s.edge === 0 ? SLICE_START : SLICE_START + SLICE;
      const d = dir(phi);
      tmpA.set(d.x * s.r, TOP_Y, d.z * s.r);
      tmpB.copy(tmpA).applyMatrix4(slice.current.matrix);
      tmpM.copy(tmpA).lerp(tmpB, 0.5);
      tmpM.y -= 0.12 + p * 0.35; // gravity sag
      line.setPoints(tmpA, tmpB, tmpM);
    });
  });

  const mainToppings = toppings.filter((t) => !inSlice(t.phi) && !nearCut(t.phi));
  const sliceToppings = toppings.filter((t) => inSlice(t.phi));

  return (
    <group ref={root}>
      <Sector start={SLICE_START + SLICE} length={Math.PI * 2 - SLICE} tex={tex} />
      <Toppings items={mainToppings} />
      <group ref={slice} matrixAutoUpdate={false}>
        <Sector start={SLICE_START} length={SLICE} tex={tex} />
        <Toppings items={sliceToppings} />
      </group>
      {STRINGS.map((s, i) => (
        <QuadraticBezierLine
          key={i}
          ref={(el: unknown) => {
            lines.current[i] = el as (typeof lines.current)[number];
          }}
          start={[0, 0, 0]}
          end={[0, 0, 0]}
          color="#ffe79a"
          lineWidth={3.2 - i * 0.3}
        />
      ))}
    </group>
  );
}

/* ------------------------------ Canvas ----------------------------- */
export default function PizzaScene({
  progress,
  onReady,
}: {
  progress: RefObject<number>;
  onReady?: () => void;
}) {
  const [dpr, setDpr] = useState(1.5);
  const [active, setActive] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);

  // Stop rendering entirely when the hero is off-screen.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        dpr={dpr}
        frameloop={active ? "always" : "never"}
        camera={{ position: [0, 6.3, 7.4], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ camera }) => {
          camera.lookAt(0, 0, 0);
          requestAnimationFrame(() => onReady?.());
        }}
      >
        <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(1.75, window.devicePixelRatio))} />
        <hemisphereLight args={["#fff4dd", "#5a3418", 0.9]} />
        <directionalLight position={[-3, 6, 4]} intensity={2.3} color="#fff1d6" />
        {/* the wood fire, from behind-right */}
        <pointLight position={[3.2, 1.4, -2.4]} intensity={14} distance={9} color="#ff7a2e" />
        <Pizza progress={progress} />
        <ContactShadows position={[0, -0.32, 0]} opacity={0.45} scale={9} blur={2.6} far={2.5} resolution={256} color="#3b200f" />
      </Canvas>
    </div>
  );
}

"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

export type PartId = "duct" | "clamp" | "flangeA" | "gasket" | "bolts" | "flangeB" | "elbow" | "ductB";
export const PARTS: { id: PartId; label: string; note: string; dir: [number, number, number] }[] = [
  { id: "duct", label: "Spiral duct section", note: "Ribbed spiral-wound round duct.", dir: [-2.6, 0, 0] },
  { id: "clamp", label: "Support clamp & hanger", note: "Band clamp and hanger rod to the structure.", dir: [0, 1.2, 0] },
  { id: "flangeA", label: "Flange (inlet side)", note: "Rolled-angle flange ring.", dir: [-1.3, 0, 0] },
  { id: "gasket", label: "Gasket", note: "Seals the flanged joint.", dir: [0, 1.1, 0.0] },
  { id: "bolts", label: "Bolts & nuts", note: "Clamp the joint together.", dir: [0, -1.4, 0] },
  { id: "flangeB", label: "Flange (outlet side)", note: "Mating flange ring.", dir: [1.3, 0, 0] },
  { id: "elbow", label: "90° elbow", note: "Changes duct direction.", dir: [1.8, 0.3, 0] },
  { id: "ductB", label: "Riser duct", note: "Vertical run to the next stage.", dir: [2.6, 1.2, 0] },
];

const R = 0.6;
function ring(outer: number, inner: number, depth: number) {
  const s = new THREE.Shape(); s.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const h = new THREE.Path(); h.absarc(0, 0, inner, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 40 });
  g.translate(0, 0, -depth / 2); g.rotateY(Math.PI / 2); return g;
}

function Model({ explode, active }: { explode: number; active: PartId | null }) {
  const { viewport } = useThree();
  const fit = Math.min(1, viewport.aspect / 1.55);
  const refs = useRef<Record<string, THREE.Group | null>>({});
  const cur = useRef(0);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: "#d3dadf", metalness: 1, roughness: 0.32, envMapIntensity: 1.4 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3a4a56", metalness: 0.85, roughness: 0.45 }), []);
  const accent = useMemo(() => new THREE.MeshStandardMaterial({ color: "#36a9e1", metalness: 0.9, roughness: 0.3 }), []);
  const flangeGeo = useMemo(() => ring(0.95, 0.5, 0.12), []);
  const gasketGeo = useMemo(() => ring(0.9, 0.55, 0.05), []);
  const bolts = useMemo(() => Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return [0, Math.cos(a) * 0.74, Math.sin(a) * 0.74] as const; }), []);

  useFrame((_, dt) => {
    cur.current = THREE.MathUtils.damp(cur.current, explode, 4, dt);
    for (const p of PARTS) { const g = refs.current[p.id]; if (g) g.position.set(p.dir[0] * cur.current, p.dir[1] * cur.current, p.dir[2] * cur.current); }
    [steel, dark, accent].forEach((m) => m.emissive.set("#000"));
    if (active) { const m = active === "bolts" ? accent : steel; m.emissive.set("#1a6f9c"); }
  });
  const set = (id: PartId) => (g: THREE.Group | null) => { refs.current[id] = g; };
  const ribs = [-3.4, -2.9, -2.4, -1.9, -1.4, -0.9, -0.4];

  return (
    <group position={[-0.7 * fit, -1.35 * fit, 0]} scale={fit}>
      <group ref={set("duct")}>
        <mesh material={steel} rotation={[0, 0, Math.PI / 2]} position={[-1.9, 0, 0]}><cylinderGeometry args={[R, R, 3.2, 48, 1, true]} /></mesh>
        {ribs.map((x) => <mesh key={x} material={steel} rotation={[0, Math.PI / 2, 0]} position={[x, 0, 0]}><torusGeometry args={[R, 0.022, 8, 48]} /></mesh>)}
      </group>
      <group ref={set("clamp")} position={[0, 0, 0]}>
        <mesh material={accent} rotation={[0, Math.PI / 2, 0]} position={[-1.7, 0, 0]}><torusGeometry args={[R + 0.04, 0.05, 12, 48]} /></mesh>
        <mesh material={dark} position={[-1.7, 1.2, 0]}><cylinderGeometry args={[0.025, 0.025, 1.2, 12]} /></mesh>
        <mesh material={dark} position={[-1.7, 1.85, 0]}><boxGeometry args={[0.6, 0.08, 0.3]} /></mesh>
      </group>
      <group ref={set("flangeA")}><mesh geometry={flangeGeo} material={steel} position={[-0.13, 0, 0]} /></group>
      <group ref={set("gasket")}><mesh geometry={gasketGeo} material={dark} position={[0, 0, 0]} /></group>
      <group ref={set("bolts")}>{bolts.map((b, i) => <mesh key={i} material={accent} rotation={[0, 0, Math.PI / 2]} position={[b[0], b[1], b[2]]}><cylinderGeometry args={[0.035, 0.035, 0.5, 10]} /></mesh>)}</group>
      <group ref={set("flangeB")}><mesh geometry={flangeGeo} material={steel} position={[0.13, 0, 0]} /></group>
      <group ref={set("elbow")}>
        <mesh material={steel} position={[0.25, 1.2, 0]} rotation={[0, 0, -Math.PI / 2]}><torusGeometry args={[1.2, R, 32, 64, Math.PI / 2]} /></mesh>
      </group>
      <group ref={set("ductB")}>
        <mesh material={steel} position={[1.45, 2.65, 0]}><cylinderGeometry args={[R, R, 2.9, 48, 1, true]} /></mesh>
        {[1.7, 2.3, 2.9, 3.5].map((y) => <mesh key={y} material={steel} rotation={[Math.PI / 2, 0, 0]} position={[1.45, y, 0]}><torusGeometry args={[R, 0.022, 8, 48]} /></mesh>)}
      </group>
    </group>
  );
}

export default function AssemblyScene({ explode, active, interactive, running }: { explode: number; active: PartId | null; interactive: boolean; running: boolean }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [1.5, 1.2, 12.8], fov: 38 }} frameloop={running ? "always" : "never"} gl={{ antialias: true, alpha: true }} style={{ touchAction: interactive ? "none" : "pan-y" }} aria-hidden>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} />
      <pointLight position={[-5, 1, 3]} intensity={25} color="#36a9e1" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={8} position={[0, 5, 3]} scale={[12, 3, 1]} />
        <Lightformer form="rect" intensity={5} color="#36a9e1" position={[-6, 0, 2]} scale={[2, 8, 1]} />
        <Lightformer form="rect" intensity={4} position={[6, -2, 2]} scale={[2, 6, 1]} />
      </Environment>
      <Model explode={explode} active={active} />
      <OrbitControls enabled={interactive} enableZoom={false} enablePan={false} enableDamping dampingFactor={0.08} minPolarAngle={0.9} maxPolarAngle={2.2} target={[0.3, 0.9, 0]} makeDefault />
    </Canvas>
  );
}

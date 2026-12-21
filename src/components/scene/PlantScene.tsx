"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export type SceneMode = "hero" | "fly";
const R = 1.2; // duct radius
const GROUND = -1.6;
const V = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);

/** Camera rail for the fly-through: outside the joint -> into the duct -> through it -> out over the plant. */
const POS = new THREE.CatmullRomCurve3([[5.8, 2.1, 5.8], [3.4, 0.9, 3.2], [0.4, 0.1, 2.4], [0, 0, -3], [0, 0, -10.4], [0, 0.3, -14.8], [4.2, 2.6, -17.5], [11, 5.6, -13], [16, 7.4, -4]].map(V));
const LOOK = new THREE.CatmullRomCurve3([[0, 0, -2], [0, 0, -3.5], [0, 0, -9], [0, 0, -15], [0, 0, -19], [0, 0.8, -26], [-1, 1.4, -33], [0, 2.4, -36], [0, 2.2, -34]].map(V));

function skyTex() {
  const c = document.createElement("canvas"); c.width = 4; c.height = 512; const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 0, 512);
  [[0, "#060a1c"], [0.26, "#141c4a"], [0.4, "#4a3f84"], [0.47, "#c0657a"], [0.5, "#f6b36a"], [0.505, "#241b2a"], [1, "#07070c"]].forEach(([s, col]) => gr.addColorStop(s as number, col as string));
  g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function glowTex() {
  const c = document.createElement("canvas"); c.width = c.height = 256; const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,190,110,.95)"); gr.addColorStop(0.35, "rgba(255,140,80,.35)"); gr.addColorStop(1, "rgba(255,120,60,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new THREE.CanvasTexture(c);
}
function ringGeo(outer: number, inner: number, depth: number) {
  const s = new THREE.Shape(); s.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const h = new THREE.Path(); h.absarc(0, 0, inner, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -depth / 2); return g;
}

function Duct({ mats }: { mats: { steel: THREE.Material; dark: THREE.Material; amber: THREE.Material; bolt: THREE.Material } }) {
  const flange = useMemo(() => ringGeo(R + 0.42, R - 0.02, 0.16), []);
  const ribs = useMemo(() => Array.from({ length: 22 }, (_, i) => -0.4 - i * 0.54), []);
  const lamps = useMemo(() => [-1.2, -2.6, -5.2, -6.6, -8, -9.4, -10.8], []);
  const bolts = useMemo(() => Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2; return [Math.cos(a) * (R + 0.24), Math.sin(a) * (R + 0.24)] as const; }), []);
  return (
    <group>
      <mesh material={mats.steel} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -6]}><cylinderGeometry args={[R, R, 12, 72, 1, true]} /></mesh>
      {ribs.map((z) => <mesh key={z} material={mats.steel} position={[0, 0, z]}><torusGeometry args={[R + 0.01, 0.028, 8, 72]} /></mesh>)}
      {[0, -4, -12].map((z) => <mesh key={z} geometry={flange} material={mats.steel} position={[0, 0, z]} />)}
      {[-4.17, -3.83].map((z) => <mesh key={z} geometry={flange} material={mats.steel} position={[0, 0, z]} />)}
      <mesh material={mats.dark} position={[0, 0, -4]}><torusGeometry args={[R + 0.2, 0.05, 8, 72]} /></mesh>
      {bolts.map(([x, y], i) => <mesh key={i} material={mats.bolt} position={[x, y, -4]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.045, 0.045, 0.62, 10]} /></mesh>)}
      {lamps.map((z) => <mesh key={z} material={mats.amber} position={[0, 0, z]}><torusGeometry args={[R - 0.04, 0.018, 6, 72]} /></mesh>)}
      {[-1.5, -6, -10.5].map((z) => [-1, 1].map((s) => (
        <group key={z + "" + s}><mesh material={mats.dark} position={[s * 1.0, (GROUND - R * 0.55) / 1 - 0.0, z]}><boxGeometry args={[0.16, 0.9, 0.16]} /></mesh></group>
      )))}
    </group>
  );
}

function Tank({ x, z, s = 1, mats }: { x: number; z: number; s?: number; mats: { tank: THREE.Material; dark: THREE.Material; lamp: THREE.Material } }) {
  return (
    <group position={[x, GROUND + 2.5 * s, z]} scale={s}>
      <mesh material={mats.tank}><cylinderGeometry args={[4, 4, 5, 56]} /></mesh>
      <mesh material={mats.tank} position={[0, 2.95, 0]}><coneGeometry args={[4.05, 0.9, 56]} /></mesh>
      {[-1.7, -0.2, 1.3].map((y) => <mesh key={y} material={mats.dark} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[4.01, 0.035, 6, 64]} /></mesh>)}
      <mesh material={mats.dark} position={[0, 2.62, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[3.95, 0.03, 6, 64]} /></mesh>
      {[0, 1, 2, 3].map((i) => { const a = (i / 4) * Math.PI * 2 + 0.4; return <mesh key={i} material={mats.lamp} position={[Math.cos(a) * 3.9, 2.9, Math.sin(a) * 3.9]}><sphereGeometry args={[0.12, 10, 10]} /></mesh>; })}
      <mesh material={mats.dark} position={[4.05, 0, 0.3]}><boxGeometry args={[0.1, 5, 0.5]} /></mesh>
    </group>
  );
}

function World({ mode, progress }: { mode: SceneMode; progress?: React.MutableRefObject<number> }) {
  const { camera, pointer, size } = useThree();
  const p = useRef(0); const light = useRef<THREE.PointLight>(null);
  const sky = useMemo(skyTex, []); const glow = useMemo(glowTex, []);
  const mats = useMemo(() => ({
    steel: new THREE.MeshStandardMaterial({ color: "#c9d0d6", metalness: 1, roughness: 0.34, side: THREE.DoubleSide, envMapIntensity: 1.5 }),
    dark: new THREE.MeshStandardMaterial({ color: "#2a3440", metalness: 0.9, roughness: 0.45 }),
    amber: new THREE.MeshBasicMaterial({ color: "#ffb25e" }),
    bolt: new THREE.MeshStandardMaterial({ color: "#8a97a3", metalness: 1, roughness: 0.3 }),
    tank: new THREE.MeshStandardMaterial({ color: "#d9d2c2", metalness: 0.65, roughness: 0.5, envMapIntensity: 1.2 }),
    lamp: new THREE.MeshBasicMaterial({ color: "#ffd08a" }),
  }), []);
  const narrow = size.width / size.height < 0.85;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (mode === "hero") {
      camera.position.set(9.5 + Math.sin(t * 0.12) * 0.8 + pointer.x * 1.1, 4.6 + pointer.y * 0.5, -5.5 + Math.cos(t * 0.1) * 0.5);
      camera.lookAt(-0.5 + pointer.x * 0.6, 1.4, -30);
      (camera as THREE.PerspectiveCamera).fov = narrow ? 62 : 44; camera.updateProjectionMatrix();
    } else {
      p.current = THREE.MathUtils.damp(p.current, progress?.current ?? 0, 4.5, dt);
      const u = Math.min(Math.max(p.current, 0), 1);
      camera.position.copy(POS.getPoint(u)); const look = LOOK.getPoint(u);
      camera.position.x += Math.sin(t * 0.5) * 0.04; camera.position.y += Math.cos(t * 0.43) * 0.03;
      camera.lookAt(look);
      const inside = THREE.MathUtils.smoothstep(u, 0.28, 0.4) * (1 - THREE.MathUtils.smoothstep(u, 0.58, 0.68));
      (camera as THREE.PerspectiveCamera).fov = (narrow ? 58 : 42) + inside * 22; camera.updateProjectionMatrix();
    }
    light.current?.position.copy(camera.position);
  });

  return (
    <>
      <fogExp2 attach="fog" args={["#2a2447", 0.014]} />
      <mesh scale={1}><sphereGeometry args={[170, 32, 24]} /><meshBasicMaterial map={sky} side={THREE.BackSide} fog={false} depthWrite={false} /></mesh>
      <mesh position={[-14, 4, -120]}><planeGeometry args={[140, 70]} /><meshBasicMaterial map={glow} transparent blending={THREE.AdditiveBlending} depthWrite={false} fog={false} /></mesh>
      <hemisphereLight args={["#6f78c8", "#1b1420", 0.7]} />
      <directionalLight position={[-18, 6, -40]} intensity={3} color="#ffb070" />
      <pointLight ref={light} intensity={mode === "fly" ? 22 : 0} distance={9} color="#ffc27a" decay={1.6} />
      {[-9, 0, 9].map((x) => <pointLight key={x} position={[x, 4.2, -33]} intensity={90} distance={26} color="#ffbf70" decay={1.8} />)}
      <Environment resolution={256} frames={1} environmentIntensity={0.9}>
        <Lightformer form="rect" intensity={4} color="#ffb070" position={[-10, 3, -20]} scale={[20, 6, 1]} />
        <Lightformer form="rect" intensity={3} color="#7f8cff" position={[8, 8, 6]} scale={[16, 4, 1]} />
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 10, 0]} scale={[12, 12, 1]} rotation-x={Math.PI / 2} />
      </Environment>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND, -40]}><planeGeometry args={[400, 400]} /><meshStandardMaterial color="#0f121a" metalness={0.5} roughness={0.38} envMapIntensity={0.9} /></mesh>
      <Duct mats={mats} />
      {[[-10, -34, 1], [0, -39, 1.15], [10, -34, 1], [-19, -44, 0.9], [20, -46, 0.9]].map(([x, z, s]) => <Tank key={x} x={x} z={z} s={s} mats={mats} />)}
      <group position={[0, 0, -26]}>
        {[-0.5, 0.45].map((y) => <mesh key={y} material={mats.dark} position={[0, y, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.33, 0.33, 34, 24]} /></mesh>)}
        {[-14, -7, 0, 7, 14].map((x) => <mesh key={x} material={mats.dark} position={[x, GROUND / 2 - 0.1, 0]}><boxGeometry args={[0.2, Math.abs(GROUND) + 0.8, 0.2]} /></mesh>)}
        <group position={[3, 1.05, 0]}><mesh material={mats.dark}><sphereGeometry args={[0.4, 16, 16]} /></mesh><mesh material={mats.dark} position={[0, 0.7, 0]}><cylinderGeometry args={[0.04, 0.04, 0.9, 8]} /></mesh><mesh material={mats.amber} position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.38, 0.04, 8, 28]} /></mesh></group>
      </group>
      <Sparkles count={narrow ? 50 : 130} scale={[34, 10, 70]} position={[0, 2, -18]} size={2.4} speed={0.25} color="#ffd9a0" opacity={0.6} />
    </>
  );
}

export default function PlantScene({ mode, progress, running = true }: { mode: SceneMode; progress?: React.MutableRefObject<number>; running?: boolean }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [9, 4, -5], fov: 44, near: 0.1, far: 400 }} frameloop={running ? "always" : "never"} gl={{ antialias: true, powerPreference: "high-performance" }} style={{ touchAction: "pan-y" }} aria-hidden>
      <World mode={mode} progress={progress} />
    </Canvas>
  );
}

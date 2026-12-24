"use client";
import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Sparkles, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer, Noise, ToneMapping, Vignette } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode } from "postprocessing";
import * as THREE from "three";

export type SceneMode = "hero" | "fly";

const R = 1.2; // duct radius (m)
const GROUND = -1.6;
const V = (a: number[]) => new THREE.Vector3(a[0], a[1], a[2]);
const SUN_ROT = 2.231 - 0.3; // rotates the HDRI so its (horizon) sun sits behind the tank farm
const SUN_DIR = (() => { // HDRI sun direction (az 37.8deg, el 1.9deg) after rotation about Y, lifted a little for visible shadows
  const x = 0.79, z = 0.612, y = 0.1, c = Math.cos(SUN_ROT), s = Math.sin(SUN_ROT);
  return new THREE.Vector3(x * c + z * s, y, -x * s + z * c).normalize();
})();

/** Camera rail: outside the joint -> into the duct -> through it -> out and up over the plant. */
const POS = new THREE.CatmullRomCurve3([[5.8, 1.9, 5.8], [3.4, 0.7, 3.2], [0.4, 0.1, 2.4], [0, 0, -3], [0, 0, -10.4], [0, 0.3, -14.8], [4.2, 2.4, -17.5], [11, 5.2, -13], [16, 7, -4]].map(V));
const LOOK = new THREE.CatmullRomCurve3([[0, 0, -2], [0, 0, -3.5], [0, 0, -9], [0, 0, -15], [0, 0, -19], [0, 0.8, -26], [-1, 1.4, -33], [0, 2.4, -36], [0, 2.2, -34]].map(V));

/* ---------- PBR helpers (CC0 scans from ambientCG, compressed) ---------- */
function usePBR(name: string, repeat: [number, number], o: THREE.MeshStandardMaterialParameters = {}) {
  const [c, n, r] = useTexture([`/tex/${name}_c.jpg`, `/tex/${name}_n.jpg`, `/tex/${name}_r.jpg`]);
  return useMemo(() => {
    const f = (t: THREE.Texture, srgb: boolean) => {
      const x = t.clone(); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set(repeat[0], repeat[1]);
      x.anisotropy = 8; x.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; x.needsUpdate = true; return x;
    };
    return new THREE.MeshStandardMaterial({ map: f(c, true), normalMap: f(n, false), roughnessMap: f(r, false), ...o });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c, n, r, repeat[0], repeat[1]]);
}

function ringGeo(outer: number, inner: number, depth: number, holes?: { n: number; r: number; hr: number }) {
  const s = new THREE.Shape(); s.absarc(0, 0, outer, 0, Math.PI * 2, false);
  const h = new THREE.Path(); h.absarc(0, 0, inner, 0, Math.PI * 2, true); s.holes.push(h);
  if (holes) for (let i = 0; i < holes.n; i++) { const a = (i / holes.n) * Math.PI * 2; const p = new THREE.Path(); p.absarc(Math.cos(a) * holes.r, Math.sin(a) * holes.r, holes.hr, 0, Math.PI * 2, true); s.holes.push(p); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 48 });
  g.translate(0, 0, -depth / 2); return g;
}
function halfBand(outer: number, inner: number, depth: number) {
  const s = new THREE.Shape(); s.absarc(0, 0, outer, Math.PI, Math.PI * 2, false); s.absarc(0, 0, inner, Math.PI * 2, Math.PI, true);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 32 }); g.translate(0, 0, -depth / 2); return g;
}
function hexGeo(r: number, depth: number) {
  const s = new THREE.Shape(); for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? s.lineTo(x, y) : s.moveTo(x, y); }
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2); return g;
}
class Helix extends THREE.Curve<THREE.Vector3> { // helix around Z (duct seam)
  constructor(private r: number, private len: number, private turns: number) { super(); }
  getPoint(t: number, target = new THREE.Vector3()) { const a = t * this.turns * Math.PI * 2; return target.set(Math.cos(a) * this.r, Math.sin(a) * this.r, -t * this.len); }
}
class Stair extends THREE.Curve<THREE.Vector3> { // helix around Y (tank staircase)
  constructor(private r: number, private y0: number, private h: number, private a0: number, private turns: number) { super(); }
  getPoint(t: number, target = new THREE.Vector3()) { const a = this.a0 + t * this.turns * Math.PI * 2; return target.set(Math.cos(a) * this.r, this.y0 + t * this.h, Math.sin(a) * this.r); }
}

type Mats = Record<"duct" | "tank" | "roof" | "steel" | "dark" | "pad" | "rubber" | "galv" | "lamp", THREE.Material>;

/** Instanced hex bolts / nuts / washers around a bolt circle. */
function BoltRing({ z, n, radius, mats }: { z: number; n: number; radius: number; mats: Mats }) {
  const shank = useRef<THREE.InstancedMesh>(null), head = useRef<THREE.InstancedMesh>(null), nut = useRef<THREE.InstancedMesh>(null), wa = useRef<THREE.InstancedMesh>(null), wb = useRef<THREE.InstancedMesh>(null);
  const hex = useMemo(() => hexGeo(0.085, 0.06), []);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, x = Math.cos(a) * radius, y = Math.sin(a) * radius;
      const put = (mesh: THREE.InstancedMesh | null, dz: number, rotZ = a) => { if (!mesh) return; q.setFromEuler(e.set(0, 0, rotZ)); m.compose(new THREE.Vector3(x, y, z + dz), q, one); mesh.setMatrixAt(i, m); };
      put(shank.current, 0); put(head.current, 0.3); put(nut.current, -0.3); put(wa.current, 0.262); put(wb.current, -0.262);
    }
    [shank, head, nut, wa, wb].forEach((r) => { if (r.current) r.current.instanceMatrix.needsUpdate = true; });
  }, [n, radius, z]);
  return (
    <group>
      <instancedMesh ref={shank} args={[undefined, undefined, n]} material={mats.galv}><cylinderGeometry args={[0.05, 0.05, 0.64, 10]} /></instancedMesh>
      <instancedMesh ref={head} args={[hex, mats.galv, n]} />
      <instancedMesh ref={nut} args={[hex, mats.galv, n]} />
      <instancedMesh ref={wa} args={[undefined, undefined, n]} material={mats.galv}><cylinderGeometry args={[0.105, 0.105, 0.014, 18]} /></instancedMesh>
      <instancedMesh ref={wb} args={[undefined, undefined, n]} material={mats.galv}><cylinderGeometry args={[0.105, 0.105, 0.014, 18]} /></instancedMesh>
    </group>
  );
}

function Duct({ m }: { m: Mats }) {
  const flange = useMemo(() => ringGeo(R + 0.4, R - 0.01, 0.16, { n: 16, r: R + 0.2, hr: 0.058 }), []);
  const endFlange = useMemo(() => ringGeo(R + 0.4, R - 0.01, 0.14, { n: 16, r: R + 0.2, hr: 0.058 }), []);
  const gasket = useMemo(() => ringGeo(R + 0.36, R - 0.01, 0.18, { n: 16, r: R + 0.2, hr: 0.058 }), []);
  const seamO = useMemo(() => new THREE.TubeGeometry(new Helix(R + 0.012, 12, 24), 520, 0.016, 6, false), []);
  const seamI = useMemo(() => new THREE.TubeGeometry(new Helix(R - 0.012, 12, 24), 520, 0.014, 6, false), []);
  const band = useMemo(() => halfBand(R + 0.07, R + 0.005, 0.16), []);
  return (
    <group>
      <mesh material={m.duct} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -6]}><cylinderGeometry args={[R, R, 12, 96, 1, true]} /></mesh>
      <mesh geometry={seamO} material={m.galv} /><mesh geometry={seamI} material={m.galv} />
      <mesh geometry={endFlange} material={m.steel} position={[0, 0, -0.07]} /><mesh geometry={endFlange} material={m.steel} position={[0, 0, -11.93]} />
      <mesh geometry={flange} material={m.steel} position={[0, 0, -4.17]} /><mesh geometry={flange} material={m.steel} position={[0, 0, -3.83]} />
      <mesh geometry={gasket} material={m.rubber} position={[0, 0, -4]} />
      <BoltRing z={-4} n={16} radius={R + 0.2} mats={m} />
      {[-1.6, -6.6, -10.4].map((z) => (
        <group key={z}>
          <mesh geometry={band} material={m.galv} position={[0, 0, z]} />
          <mesh material={m.pad} position={[0, GROUND + 0.2, z]}><boxGeometry args={[1.7, 0.4, 0.7]} /></mesh>
          <mesh material={m.dark} position={[0, -R - 0.03, z]}><boxGeometry args={[1.1, 0.05, 0.3]} /></mesh>
        </group>
      ))}
    </group>
  );
}

function Tank({ x, z, s = 1, detail = false, m }: { x: number; z: number; s?: number; detail?: boolean; m: Mats }) {
  const seams = useRef<THREE.InstancedMesh>(null), treads = useRef<THREE.InstancedMesh>(null), ribs = useRef<THREE.InstancedMesh>(null), posts = useRef<THREE.InstancedMesh>(null);
  const stairRail = useMemo(() => new THREE.TubeGeometry(new Stair(4.62, 1.35, 5.0, 0.6, 0.95), 120, 0.025, 6), []);
  const stairLow = useMemo(() => new THREE.TubeGeometry(new Stair(4.62, 0.65, 5.0, 0.6, 0.95), 120, 0.02, 6), []);
  const H = 5, BASE = 0.5;
  useLayoutEffect(() => {
    const mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    if (seams.current) { let i = 0; for (let c = 0; c < 3; c++) for (let k = 0; k < 16; k++) { const a = ((k + (c % 2) * 0.5) / 16) * Math.PI * 2; q.setFromEuler(e.set(0, -a, 0)); mt.compose(new THREE.Vector3(Math.cos(a) * 4.012, BASE + 0.85 + c * 1.67, Math.sin(a) * 4.012), q, new THREE.Vector3(1, 1, 1)); seams.current.setMatrixAt(i++, mt); } seams.current.instanceMatrix.needsUpdate = true; }
    if (ribs.current) { const slope = Math.atan(0.8 / 4.1); for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; q.setFromEuler(e.set(0, -a, 0)); const dir = new THREE.Vector3(1, 0, 0).applyQuaternion(q); const rq = new THREE.Quaternion().setFromEuler(e.set(0, -a, -slope)); mt.compose(new THREE.Vector3(dir.x * 2.05, BASE + H + 0.41, dir.z * 2.05), rq, new THREE.Vector3(1, 1, 1)); ribs.current.setMatrixAt(k, mt); } ribs.current.instanceMatrix.needsUpdate = true; }
    if (posts.current) { for (let k = 0; k < 32; k++) { const a = (k / 32) * Math.PI * 2; mt.compose(new THREE.Vector3(Math.cos(a) * 4.0, BASE + H + 0.55, Math.sin(a) * 4.0), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)); posts.current.setMatrixAt(k, mt); } posts.current.instanceMatrix.needsUpdate = true; }
    if (treads.current) { const st = new Stair(4.4, 0.5, 5.0, 0.6, 0.95); const p = new THREE.Vector3(); for (let k = 0; k < 40; k++) { const t = k / 39; st.getPoint(t, p); const a = 0.6 + t * 0.95 * Math.PI * 2; q.setFromEuler(e.set(0, -a, 0)); mt.compose(new THREE.Vector3(p.x, BASE + t * 5.0 + 0.5, p.z).setY(0.5 + t * 5.0), q, new THREE.Vector3(1, 1, 1)); treads.current.setMatrixAt(k, mt); } treads.current.instanceMatrix.needsUpdate = true; }
  }, []);
  return (
    <group position={[x, GROUND, z]} scale={s}>
      <mesh material={m.pad} position={[0, BASE / 2, 0]}><cylinderGeometry args={[4.35, 4.45, BASE, 64]} /></mesh>
      <mesh material={m.tank} position={[0, BASE + H / 2, 0]}><cylinderGeometry args={[4, 4, H, 96]} /></mesh>
      {[1.67, 3.34].map((y) => <mesh key={y} material={m.dark} position={[0, BASE + y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[4.008, 0.022, 6, 96]} /></mesh>)}
      <instancedMesh ref={seams} args={[undefined, undefined, 48]} material={m.dark}><boxGeometry args={[0.03, 1.6, 0.03]} /></instancedMesh>
      <mesh material={m.roof} position={[0, BASE + H + 0.4, 0]}><coneGeometry args={[4.12, 0.8, 96]} /></mesh>
      <mesh material={m.steel} position={[0, BASE + H, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[4.03, 0.07, 8, 96]} /></mesh>
      <instancedMesh ref={ribs} args={[undefined, undefined, 24]} material={m.dark}><boxGeometry args={[4.1, 0.05, 0.06]} /></instancedMesh>
      <mesh material={m.steel} position={[0, BASE + H + 0.9, 0]}><cylinderGeometry args={[0.35, 0.45, 0.28, 24]} /></mesh>
      <mesh material={m.dark} position={[0, BASE + H + 1.07, 0]}><cylinderGeometry args={[0.5, 0.5, 0.05, 24]} /></mesh>
      <instancedMesh ref={posts} args={[undefined, undefined, 32]} material={m.steel}><cylinderGeometry args={[0.018, 0.018, 1.1, 6]} /></instancedMesh>
      {[0.55, 1.1].map((y) => <mesh key={y} material={m.steel} position={[0, BASE + H + y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[4.0, 0.018, 6, 96]} /></mesh>)}
      {detail && (<>
        <instancedMesh ref={treads} args={[undefined, undefined, 40]} material={m.steel}><boxGeometry args={[0.78, 0.05, 0.3]} /></instancedMesh>
        <mesh geometry={stairRail} material={m.steel} /><mesh geometry={stairLow} material={m.steel} />
        <group position={[2.9, 0.9, 2.9]} rotation={[0, -0.78, 0]}><mesh material={m.steel} rotation={[0, 0, Math.PI / 2]} position={[1.2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 2.4, 24]} /></mesh><mesh material={m.steel} position={[2.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.44, 0.44, 0.1, 24]} /></mesh></group>
      </>)}
    </group>
  );
}

function PipeRack({ m }: { m: Mats }) {
  const flange = useMemo(() => ringGeo(0.6, 0.3, 0.1), []);
  const frames = [-15, -7.5, 0, 7.5, 15];
  return (
    <group position={[0, 0, -26]}>
      {[[-0.5, 0.33, m.steel], [0.45, 0.27, m.galv], [1.3, 0.2, m.steel]].map(([y, r, mat], i) => (
        <mesh key={i} material={mat as THREE.Material} position={[0, y as number, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[r as number, r as number, 36, 40]} /></mesh>
      ))}
      {[-10, 2.5, 11].map((x) => [-0.5, 0.45].map((y) => <mesh key={x + "" + y} geometry={flange} material={m.steel} position={[x, y, 0]} rotation={[0, Math.PI / 2, 0]} scale={y < 0 ? 0.62 : 0.5} />))}
      {frames.map((x) => (
        <group key={x} position={[x, 0, 0]}>
          {[-0.9, 0.9].map((dz) => <mesh key={dz} material={m.dark} position={[0, (GROUND + 1.5) / 2 - 0.05, dz]}><boxGeometry args={[0.22, Math.abs(GROUND) + 1.5, 0.22]} /></mesh>)}
          <mesh material={m.dark} position={[0, -1.05, 0]}><boxGeometry args={[0.2, 0.2, 2.1]} /></mesh>
          <mesh material={m.dark} position={[0, 0.1, 0]}><boxGeometry args={[0.2, 0.18, 2.1]} /></mesh>
          <mesh material={m.pad} position={[0, GROUND + 0.1, 0.9]}><boxGeometry args={[0.7, 0.2, 0.7]} /></mesh><mesh material={m.pad} position={[0, GROUND + 0.1, -0.9]}><boxGeometry args={[0.7, 0.2, 0.7]} /></mesh>
        </group>
      ))}
      <group position={[4.2, 0.45, 0]}>
        <mesh material={m.dark}><boxGeometry args={[1.0, 0.7, 0.7]} /></mesh>
        <mesh material={m.dark} position={[0, 0.55, 0]}><cylinderGeometry args={[0.2, 0.26, 0.5, 18]} /></mesh>
        <mesh material={m.dark} position={[0, 1.1, 0]}><cylinderGeometry args={[0.035, 0.035, 0.8, 8]} /></mesh>
        <mesh material={m.steel} position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.36, 0.035, 8, 32]} /></mesh>
        {[0, 1].map((k) => <mesh key={k} material={m.steel} position={[0, 1.5, 0]} rotation={[0, k * Math.PI / 2, 0]}><boxGeometry args={[0.72, 0.025, 0.025]} /></mesh>)}
      </group>
    </group>
  );
}

function LightPole({ x, z, m }: { x: number; z: number; m: Mats }) {
  return (
    <group position={[x, GROUND, z]}>
      <mesh material={m.dark} position={[0, 3.5, 0]}><cylinderGeometry args={[0.06, 0.1, 7, 10]} /></mesh>
      <mesh material={m.dark} position={[0.35, 7, 0]}><boxGeometry args={[0.8, 0.07, 0.07]} /></mesh>
      <mesh material={m.lamp} position={[0.7, 6.92, 0]}><boxGeometry args={[0.34, 0.06, 0.2]} /></mesh>
      <pointLight position={[0.7, 6.6, 0]} intensity={70} distance={22} color="#ffc27a" decay={1.7} />
    </group>
  );
}

function World({ mode, progress, lite }: { mode: SceneMode; progress?: React.MutableRefObject<number>; lite: boolean }) {
  const { camera, pointer, size, invalidate } = useThree();
  const p = useRef(0); const head = useRef<THREE.PointLight>(null); const plant = useRef<THREE.Group>(null);
  const narrow = size.width / size.height < 0.85;

  const duct = usePBR("duct", [8, 6], { metalness: 0.95, roughness: 1, side: THREE.DoubleSide, color: "#e9edf0" });
  const tank = usePBR("tank", [10, 2.5], { metalness: 0.25, roughness: 1, color: "#f1ece2" });
  const roof = usePBR("steel", [6, 2], { metalness: 0.6, roughness: 1, color: "#b8bcc0" });
  const steel = usePBR("steel", [2, 2], { metalness: 0.85, roughness: 1, color: "#aeb4b9" });
  const dark = usePBR("steel", [3, 3], { metalness: 0.7, roughness: 1, color: "#454c52" });
  const pad = usePBR("pad", [2, 2], { metalness: 0, roughness: 1, color: "#b9b5ac" });
  const ground = usePBR("ground", [70, 70], { metalness: 0.05, roughness: 0.78, color: "#8b8d92" });
  const mats = useMemo<Mats>(() => ({
    duct, tank, roof, steel, dark, pad,
    rubber: new THREE.MeshStandardMaterial({ color: "#111214", roughness: 0.85 }),
    galv: new THREE.MeshStandardMaterial({ color: "#c4cace", metalness: 1, roughness: 0.35 }),
    lamp: new THREE.MeshBasicMaterial({ color: "#ffe2b0" }),
  }), [duct, tank, roof, steel, dark, pad]);

  // Hero drifts slowly, so 30 fps looks identical and halves GPU work and battery use.
  useEffect(() => { if (mode !== "hero") return; const id = setInterval(invalidate, lite ? 50 : 33); return () => clearInterval(id); }, [mode, invalidate, lite]);
  useEffect(() => { plant.current?.traverse((o) => { if ((o as THREE.Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; } }); }, [mats]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (mode === "hero") {
      camera.position.set(9.5 + Math.sin(t * 0.12) * 0.8 + pointer.x * 1.1, 3.4 + pointer.y * 0.4, -5.5 + Math.cos(t * 0.1) * 0.5);
      camera.lookAt(-0.5 + pointer.x * 0.6, 1.6, -30);
      (camera as THREE.PerspectiveCamera).fov = narrow ? 62 : 42; camera.updateProjectionMatrix();
    } else {
      p.current = THREE.MathUtils.damp(p.current, progress?.current ?? 0, 4.5, dt);
      const u = Math.min(Math.max(p.current, 0), 1);
      camera.position.copy(POS.getPoint(u)); const look = LOOK.getPoint(u);
      camera.position.x += Math.sin(t * 0.5) * 0.035; camera.position.y += Math.cos(t * 0.43) * 0.025;
      camera.lookAt(look);
      const inside = THREE.MathUtils.smoothstep(u, 0.28, 0.4) * (1 - THREE.MathUtils.smoothstep(u, 0.58, 0.68));
      (camera as THREE.PerspectiveCamera).fov = (narrow ? 58 : 40) + inside * 20; camera.updateProjectionMatrix();
      if (head.current) { head.current.position.copy(camera.position); head.current.intensity = 3 + inside * 14; }
    }
  });

  const sunPos = SUN_DIR.clone().multiplyScalar(140);
  return (
    <>
      <Environment files="/hdr/sunset.hdr" background backgroundBlurriness={0.015} environmentIntensity={0.85} backgroundIntensity={1} environmentRotation={[0, SUN_ROT, 0]} backgroundRotation={[0, SUN_ROT, 0]} />
      <fogExp2 attach="fog" args={["#a07a74", 0.0105]} />
      <directionalLight position={sunPos} intensity={5.2} color="#ffb47a" castShadow={!lite} shadow-mapSize={narrow ? [1024, 1024] : [2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.04}
        shadow-camera-left={-48} shadow-camera-right={48} shadow-camera-top={42} shadow-camera-bottom={-42} shadow-camera-near={1} shadow-camera-far={320} />
      <pointLight ref={head} intensity={0} distance={10} color="#ffcf9a" decay={1.6} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GROUND, -40]} receiveShadow material={ground}><planeGeometry args={[400, 400]} /></mesh>
      <group ref={plant}>
        <mesh material={mats.pad} position={[0, GROUND + 0.02, -8]}><boxGeometry args={[9, 0.04, 26]} /></mesh>
        <Duct m={mats} />
        <PipeRack m={mats} />
        {[[-10, -36, 1, true], [0, -42, 1.15, false], [10, -36, 1, false], [-22, -48, 0.95, false], [23, -50, 0.95, false]].map(([x, z, s, d]) => <Tank key={x as number} x={x as number} z={z as number} s={s as number} detail={d as boolean} m={mats} />)}
        {[[-6, -30], [7, -30], [-18, -40], [18, -40]].map(([x, z]) => <LightPole key={x + "" + z} x={x} z={z} m={mats} />)}
      </group>
      {!lite && <Sparkles count={90} scale={[30, 8, 60]} position={[0, 2, -16]} size={1.6} speed={0.2} color="#ffe3b8" opacity={0.35} />}
    </>
  );
}

/** Phones and low-core devices get a lighter render: no shadows, no post-processing, 1x pixel ratio. */
const isLite = () => typeof window !== "undefined" && (window.innerWidth < 820 || (navigator.hardwareConcurrency ?? 8) <= 4);

export default function PlantScene({ mode, progress, running = true }: { mode: SceneMode; progress?: React.MutableRefObject<number>; running?: boolean }) {
  const lite = useMemo(isLite, []);
  return (
    <Canvas shadows={lite ? false : "percentage"} dpr={lite ? 1 : [1, 1.5]} camera={{ position: [9, 3.5, -5], fov: 42, near: 0.1, far: 500 }} frameloop={running ? (mode === "hero" ? "demand" : "always") : "never"}
      gl={{ antialias: lite, powerPreference: "high-performance", toneMapping: lite ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping }} style={{ touchAction: "pan-y" }} aria-hidden>
      <Suspense fallback={null}>
        <World mode={mode} progress={progress} lite={lite} />
        {!lite && <EffectComposer multisampling={4}>
          <Bloom intensity={0.55} luminanceThreshold={0.92} luminanceSmoothing={0.25} mipmapBlur />
          <Vignette offset={0.28} darkness={0.55} />
          <Noise opacity={0.045} blendFunction={BlendFunction.SOFT_LIGHT} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>}
      </Suspense>
    </Canvas>
  );
}

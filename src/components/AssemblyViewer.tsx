"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { PARTS, type PartId } from "./AssemblyScene";

const Scene = dynamic(() => import("./AssemblyScene"), { ssr: false });

function webglOK() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } }

/** Lazy 3D viewer: the three.js chunk loads only when the section nears the viewport, and rendering pauses when it leaves. */
export function AssemblyViewer() {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ok, setOk] = useState(true);
  const [coarse, setCoarse] = useState(false);
  const [unlocked, setUnlocked] = useState(true);
  const [explode, setExplode] = useState(0);
  const [active, setActive] = useState<PartId | null>(null);
  const demoed = useRef(false);

  useEffect(() => {
    setOk(webglOK());
    const c = window.matchMedia("(pointer: coarse)").matches; setCoarse(c); setUnlocked(!c);
    const io = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { rootMargin: "300px 0px" });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // One-time demo: gently explode the model the first time it is on screen.
  useEffect(() => {
    if (!visible || demoed.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    demoed.current = true; const t = setTimeout(() => setExplode(0.75), 700); return () => clearTimeout(t);
  }, [visible]);

  const activePart = PARTS.find((p) => p.id === active);
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div ref={box} className="brackets relative aspect-[4/3] w-full overflow-hidden border rule bg-gradient-to-br from-steel/60 to-transparent lg:col-span-8 lg:aspect-[16/11]">
        {ok && near ? <Scene explode={explode} active={active} interactive={unlocked} running={visible} /> : (
          <div className="flex h-full items-center justify-center p-8 text-center"><p className="tech">{ok ? "Loading 3D model…" : "3D preview not supported on this device. Use the parts list."}</p></div>
        )}
        <p className="tech pointer-events-none absolute left-4 top-4">3D model · ductwork joint</p>
        <p className="tech pointer-events-none absolute bottom-4 left-4">{unlocked ? "Drag to rotate" : ""}</p>
        {coarse && ok && <button onClick={() => setUnlocked(!unlocked)} className="tech absolute bottom-3 right-3 border border-accent bg-ink/80 px-3 py-2 text-accent backdrop-blur">{unlocked ? "Lock (scroll page)" : "Tap to rotate 3D"}</button>}
        {activePart && <p className="pointer-events-none absolute left-4 top-12 max-w-[13rem] bg-ink/80 p-3 text-sm backdrop-blur"><span className="font-display text-base uppercase">{activePart.label}</span><br /><span className="text-mute">{activePart.note}</span></p>}
      </div>

      <div className="lg:col-span-4">
        <label className="tech block" htmlFor="explode">Explode — {Math.round(explode * 100)}%</label>
        <input id="explode" type="range" min={0} max={1} step={0.01} value={explode} onChange={(e) => setExplode(+e.target.value)} className="mt-3 w-full accent-[var(--color-accent)]" />
        <ul className="mt-8 divide-y divide-silver/15 border-y rule">
          {PARTS.map((p, i) => (
            <li key={p.id}>
              <button onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(p.id)} onBlur={() => setActive(null)} onClick={() => setActive(active === p.id ? null : p.id)}
                className={`flex w-full items-center gap-4 py-3 text-left transition-colors hover:text-accent ${active === p.id ? "text-accent" : ""}`} aria-pressed={active === p.id}>
                <span className="tech w-6">{String(i + 1).padStart(2, "0")}</span><span className="font-display text-lg uppercase">{p.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="tech mt-4">Rotate, explode and inspect each component.</p>
      </div>
    </div>
  );
}

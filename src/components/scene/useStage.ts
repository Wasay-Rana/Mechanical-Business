"use client";
import { useEffect, useRef, useState } from "react";

type Nav = Navigator & { deviceMemory?: number };
function webglOK() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } }

/** Decides whether to run the 3D scene (WebGL present, no reduced motion, not a very low-memory device) and tracks visibility. */
export function useStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mem = (navigator as Nav).deviceMemory;
    if (reduce || (mem !== undefined && mem < 2) || !webglOK()) return;
    setSupported(true);
    // Start the heavy 3D only after the page has loaded and the browser is idle, so first paint stays fast.
    let cancelled = false; let t: ReturnType<typeof setTimeout>;
    const start = () => { t = setTimeout(() => { if (!cancelled) setEnabled(true); }, 600); };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    return () => { cancelled = true; clearTimeout(t); window.removeEventListener("load", start); };
  }, []);
  // Re-observe whenever the observed element may have changed (fallback root -> 3D stage).
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px 0px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [supported]);
  return { ref, supported, enabled, visible };
}

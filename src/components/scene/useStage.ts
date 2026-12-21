"use client";
import { useEffect, useRef, useState } from "react";

type Nav = Navigator & { deviceMemory?: number };
function webglOK() { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } }

/** Decides whether to run the 3D scene (WebGL present, no reduced motion, not a very low-memory device) and tracks visibility. */
export function useStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mem = (navigator as Nav).deviceMemory;
    setEnabled(!reduce && !(mem !== undefined && mem < 2) && webglOK());
  }, []);
  // Re-observe whenever the observed element may have changed (fallback root -> 3D stage).
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "200px 0px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [enabled]);
  return { ref, enabled, visible };
}

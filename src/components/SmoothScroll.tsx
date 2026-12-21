"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. Disabled for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Pinned sections measure the page once; re-measure whenever fonts, images or content change its height.
    let t: ReturnType<typeof setTimeout>;
    const refresh = () => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 150); };
    let lastH = document.documentElement.scrollHeight;
    const ro = new ResizeObserver(() => { const h = document.documentElement.scrollHeight; if (Math.abs(h - lastH) > 2) { lastH = h; refresh(); } });
    ro.observe(document.body);
    window.addEventListener("load", refresh); window.addEventListener("resize", refresh);
    document.fonts?.ready.then(refresh);
    const cleanupRefresh = () => { clearTimeout(t); ro.disconnect(); window.removeEventListener("load", refresh); window.removeEventListener("resize", refresh); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return cleanupRefresh;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { cleanupRefresh(); gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  return null;
}

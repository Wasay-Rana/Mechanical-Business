"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Thin accent line across the top of the viewport showing page progress. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const t = gsap.to(bar.current, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, []);
  return <div ref={bar} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-accent" aria-hidden />;
}

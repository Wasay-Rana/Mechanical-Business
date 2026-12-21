"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Moves its (oversized) child slowly against the scroll. Wrap in an `overflow-hidden` frame. */
export function Parallax({ children, amount = 8, className = "" }: { children: React.ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const t = gsap.fromTo(ref.current, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: ref.current.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    return () => { t.scrollTrigger?.kill(); t.kill(); };
  }, [amount]);
  return <div ref={ref} className={`absolute inset-x-0 -inset-y-[10%] ${className}`}>{children}</div>;
}

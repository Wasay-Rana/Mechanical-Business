"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Desktop: pinned section whose steps travel horizontally with the scroll. Mobile / reduced motion: plain grid. */
export function ProcessRail({ steps }: { steps: string[] }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => track.current!.scrollWidth - window.innerWidth + 96;
      gsap.to(track.current, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: section.current, pin: true, scrub: 0.6, end: () => "+=" + dist(), invalidateOnRefresh: true } });
    });
    return () => mm.revert();
  }, []);
  return (
    <div ref={section} className="lg:flex lg:h-svh lg:items-center lg:overflow-hidden">
      <ol ref={track} className="grid gap-px sm:grid-cols-2 lg:flex lg:w-max lg:gap-6 lg:px-12">
        {steps.map((s, i) => (
          <li key={s} className="rule border bg-ink p-8 lg:flex lg:h-[26rem] lg:w-[26rem] lg:shrink-0 lg:flex-col lg:justify-between lg:p-10">
            <span className="num text-6xl text-outline lg:text-8xl">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-10 font-display text-2xl uppercase leading-tight lg:text-3xl">{s}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

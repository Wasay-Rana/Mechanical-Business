"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStage } from "./scene/useStage";

const PlantScene = dynamic(() => import("./scene/PlantScene"), { ssr: false });

const chapters = [
  { k: "The joint", t: "Every system starts with a joint done right.", d: "Flanged, gasketed and bolted. Ductwork and pipework fabricated and installed to specification.", from: 0 },
  { k: "Inside the run", t: "Built to carry the load.", d: "Spiral-wound ducting, true and clean from one end to the other.", from: 0.27 },
  { k: "The plant", t: "Where it all connects.", d: "Vessels, ducting, tanks and steel. We repair and restore plant so it keeps running.", from: 0.62 },
  { k: "The site", t: "Quality · Safety · Commitment.", d: "Planned carefully, executed safely and handed over properly.", from: 0.86 },
];

/** Pinned scroll story: the camera flies along a rail through the 3D plant as you scroll. Falls back to stacked chapters. */
export function FlyThrough() {
  const { ref, supported, enabled, visible } = useStage();
  const wrap = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [idx, setIdx] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (!supported || !wrap.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: wrap.current, start: "top top", end: "bottom bottom",
      onUpdate: (s) => {
        progress.current = s.progress;
        const i = chapters.reduce((a, c, n) => (s.progress >= c.from ? n : a), 0);
        setIdx((prev) => (prev === i ? prev : i));
        setPct(Math.round(s.progress * 100));
      },
    });
    return () => st.kill();
  }, [supported]);

  if (!supported) {
    const photos = ["/images/port-qasim-plant.jpg", "/images/aga-khan-project.jpg", "/images/port-qasim-plant.jpg", "/images/site-ceremony-3.jpg"];
    return (
      <section className="theme-night bg-[#0b1020] py-24 text-white"><div ref={ref} />
        <div className="mx-auto grid max-w-[88rem] gap-px px-6 md:grid-cols-2">
          {chapters.map((c, i) => (
            <div key={c.k} className="relative min-h-[22rem] overflow-hidden border border-white/10">
              <Image src={photos[i]} alt="" fill sizes="50vw" className="object-cover opacity-40" />
              <div className="relative p-8"><p className="tech text-accent">0{i + 1} / 04 · {c.k}</p><h3 className="h-display mt-4 text-4xl">{c.t}</h3><p className="mt-4 max-w-sm text-white/70">{c.d}</p></div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const c = chapters[idx];
  return (
    <section ref={wrap} className="relative h-[560svh] bg-[#070a18] text-white" aria-label="Fly-through: from the joint to the plant">
      <div ref={ref} className="sticky top-0 h-svh overflow-hidden">
        <Image src="/images/port-qasim-plant.jpg" alt="" fill sizes="100vw" className="object-cover opacity-50" />
        {enabled && <div className="absolute inset-0 animate-[chapterIn_1s_ease-out_both]"><PlantScene mode="fly" progress={progress} running={visible} /></div>}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        {/* chapter copy */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto max-w-[88rem] px-6 pb-16 md:pb-20">
          <div key={idx} className="max-w-2xl" style={{ animation: "chapterIn .8s cubic-bezier(.2,.7,.2,1) both" }}>
            <p className="tech flex items-center gap-4 text-accent"><span className="h-px w-10 bg-accent" />0{idx + 1} · {c.k}</p>
            <h2 className="h-display mt-5 text-[2.6rem] leading-[.95] sm:text-6xl md:text-7xl">{c.t}</h2>
            <p className="mt-5 max-w-md text-lg text-white/75">{c.d}</p>
            {idx === chapters.length - 1 && <Link href="/contact" className="btn btn-primary pointer-events-auto mt-8">Discuss your project →</Link>}
          </div>
        </div>
        {/* progress rail + counter, like a product reel */}
        <div className="pointer-events-none absolute left-5 top-1/2 hidden h-48 w-px -translate-y-1/2 bg-white/20 md:block"><span className="absolute left-0 top-0 w-px bg-accent" style={{ height: `${pct}%` }} /></div>
        <p className="tech pointer-events-none absolute right-6 top-28 text-white/80">0{idx + 1} / 0{chapters.length}</p>
        <p className="tech pointer-events-none absolute bottom-6 right-6 hidden text-white/60 md:block">Scroll to move through the plant</p>
      </div>
    </section>
  );
}

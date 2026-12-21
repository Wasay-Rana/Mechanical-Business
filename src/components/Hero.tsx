"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Magnetic } from "./Magnetic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { company } from "@/content/site";

const spots = [
  { x: 46, y: 58, label: "Process vessel" },
  { x: 62, y: 10, label: "Overhead ducting" },
  { x: 82, y: 72, label: "Side duct & branch" },
  { x: 24, y: 24, label: "Handrails & supports" },
];
const facts = ["Civil contracting & construction", "Plant & equipment repair", "Fabrication & welding", "Quality · Safety · Commitment"];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [hot, setHot] = useState<number | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from("[data-line]", { yPercent: 115, duration: 1.15, ease: "expo.out", stagger: 0.12 });
      gsap.from("[data-fade]", { opacity: 0, y: 22, duration: 1, delay: 0.45, stagger: 0.1, ease: "power3.out" });
      gsap.from("[data-photo]", { clipPath: "inset(0 0 100% 0)", duration: 1.5, ease: "expo.inOut", delay: 0.1 });
      gsap.from("[data-photo-img]", { scale: 1.25, duration: 2, ease: "expo.out", delay: 0.1 });
      gsap.to("[data-photo-img]", { yPercent: 9, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="blueprint-grid relative overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7 lg:pb-14">
          <p data-fade className="tech mb-8 flex items-center gap-4 text-accent"><span className="h-px w-12 bg-accent" />{company.name} · {company.city}</p>
          <h1 className="h-display text-[clamp(3.4rem,11.5vw,5rem)] sm:text-[clamp(4rem,10vw,8.5rem)] lg:text-[clamp(5rem,8.4vw,9.5rem)]">
            <span className="block overflow-hidden whitespace-nowrap pb-[.06em]"><span data-line className="block">Engineering</span></span>
            <span className="block overflow-hidden whitespace-nowrap pb-[.06em]"><span data-line className="block text-accent">the future.</span></span>
          </h1>
          <p data-fade className="mt-8 max-w-lg text-lg text-silver md:text-xl">Precision. Innovation. Engineering excellence.<br /><span className="text-mute">{company.descriptor}. {company.tagline}.</span></p>
          <div data-fade className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <Magnetic><Link href="/projects" className="btn btn-primary w-full sm:w-auto">Explore our projects →</Link></Magnetic>
            <Magnetic><Link href="/services" className="btn btn-ghost w-full sm:w-auto">Discover our capabilities</Link></Magnetic>
          </div>
        </div>

        <figure data-photo className="brackets relative aspect-[4/5] w-full overflow-hidden lg:col-span-5 lg:mb-14">
          <div data-photo-img className="absolute inset-[-6%]">
            <Image src="/images/port-qasim-plant.jpg" alt="Process vessel and ducting at the Port Qasim plant" fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
          {spots.map((s, i) => (
            <button key={s.label} onClick={() => setHot(hot === i ? null : i)} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)} aria-label={s.label} aria-expanded={hot === i}
              className="group absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" aria-hidden />
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/80 bg-black/50 font-mono text-[10px] text-white backdrop-blur">{i + 1}</span>
              {hot === i && <span className="tech absolute left-9 top-1/2 -translate-y-1/2 whitespace-nowrap bg-black/80 px-3 py-2 text-white">{s.label}</span>}
            </button>
          ))}
          <figcaption className="tech pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between text-white/90">
            <span>Fig. 01 — Port Qasim plant</span><span className="text-accent">Repair works</span>
          </figcaption>
        </figure>
      </div>

      <ul className="mx-auto mt-6 grid max-w-[88rem] grid-cols-2 border-t rule px-6 lg:grid-cols-4">
        {facts.map((f, i) => (
          <li key={f} className="border-b rule py-6 pr-4 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
            <span className="tech text-accent">/ 0{i + 1}</span><p className="mt-2 font-display text-lg uppercase leading-tight md:text-xl">{f}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

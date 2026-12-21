"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Magnetic } from "./Magnetic";
import { useStage } from "./scene/useStage";
import { company } from "@/content/site";

const PlantScene = dynamic(() => import("./scene/PlantScene"), { ssr: false });

/** Full-bleed cinematic hero: the live 3D plant at dusk (drifting camera, cursor parallax). Falls back to the Port Qasim photograph. */
export function Hero() {
  const { ref, enabled, visible } = useStage();
  const text = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !text.current) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-line]", { yPercent: 115, duration: 1.2, ease: "expo.out", stagger: 0.12, delay: 0.15 });
      gsap.from("[data-fade]", { opacity: 0, y: 22, duration: 1, delay: 0.55, stagger: 0.1, ease: "power3.out" });
    }, text);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="theme-night relative isolate flex min-h-svh items-end overflow-hidden bg-[#070a18] text-white">
      <div className="absolute inset-0 -z-10">
        <Image src="/images/port-qasim-plant.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-60" />
        {enabled && <div className="absolute inset-0 animate-[chapterIn_1.2s_ease-out_both]"><PlantScene mode="hero" running={visible} /></div>}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070a18] to-transparent" />
      </div>

      <div ref={text} className="mx-auto w-full max-w-[88rem] px-6 pb-20 pt-40 md:pb-28">
        <p data-fade className="tech mb-7 flex items-center gap-4 text-accent"><span className="h-px w-12 bg-accent" />{company.name} · {company.city}</p>
        <h1 className="h-display text-[clamp(3.2rem,9vw,8.6rem)]">
          <span className="block overflow-hidden whitespace-nowrap pb-[.06em]"><span data-line className="block">Engineering</span></span>
          <span className="block overflow-hidden whitespace-nowrap pb-[.06em]"><span data-line className="block text-accent">the future.</span></span>
        </h1>
        <p data-fade className="mt-7 max-w-lg text-lg text-white/80 md:text-xl">Precision. Innovation. Engineering excellence.<br /><span className="text-white/60">{company.descriptor} and civil contractor.</span></p>
        <div data-fade className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Magnetic><Link href="/projects" className="btn btn-primary w-full sm:w-auto">Explore our projects →</Link></Magnetic>
          <Magnetic><Link href="/services" className="btn btn-ghost w-full !text-white sm:w-auto">Discover our capabilities</Link></Magnetic>
        </div>
      </div>

      <div className="tech absolute bottom-8 right-6 hidden items-center gap-3 text-white/70 md:flex">Scroll <span className="relative block h-14 w-px overflow-hidden bg-white/30 scrollcue" aria-hidden /></div>
    </section>
  );
}

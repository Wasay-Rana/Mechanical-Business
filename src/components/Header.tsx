"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { company, nav } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 border-b border-silver/10 bg-ink/80 backdrop-blur-xl ${solid || open ? "" : "lg:border-transparent lg:bg-transparent lg:backdrop-blur-none"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label={company.name}>
          <Image src={company.logo!} alt={company.name} width={754} height={173} className="logo-img h-8 w-auto sm:h-9" priority />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.filter((n) => n.href !== "/contact").map((n) => <Link key={n.href} href={n.href} className="tech transition-colors hover:text-white">{n.label}</Link>)}
          <Link href="/contact" className="btn btn-primary !px-5 !py-2.5">Get a quote</Link>
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-3 lg:hidden"><ThemeToggle /><button className="tech" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "Close ✕" : "Menu ☰"}</button></div>
      </div>
      {open && (
        <nav id="mobile-nav" className="h-[calc(100svh-5rem)] overflow-auto border-t border-silver/10 bg-ink px-6 py-6 lg:hidden" aria-label="Mobile">
          {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-silver/10 py-5 font-display text-3xl uppercase">{n.label}</Link>)}
        </nav>
      )}
    </header>
  );
}

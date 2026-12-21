"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { company, nav } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState<"night" | "paper">("night");
  const path = usePathname();
  useEffect(() => {
    const lum = (c: string) => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b, al = "1"] = m.map(Number); if (+al < 0.5) return null; return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; };
    const probe = () => {
      const hdr = document.querySelector<HTMLElement>(".site-header");
      let l: number | null = null;
      for (const x of [0.2, 0.5, 0.8]) {
        for (const el of document.elementsFromPoint(innerWidth * x, 48)) {
          if (hdr?.contains(el) || el.tagName === "CANVAS") continue;
          let n: Element | null = el;
          while (n && l === null) { l = lum(getComputedStyle(n).backgroundColor); n = n.parentElement; }
          if (l !== null) break;
        }
        if (l !== null) break;
      }
      setTone(l !== null && l > 0.6 ? "paper" : "night");
    };
    let raf = 0; const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(probe); };
    probe(); const t = setTimeout(probe, 400);
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { clearTimeout(t); cancelAnimationFrame(raf); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [path]);
  return (
    <header className={`site-header ${open ? "theme-night " : tone === "paper" ? "theme-paper " : "theme-night "}fixed inset-x-0 top-0 z-50 transition-colors duration-300`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" onClick={() => setOpen(false)} aria-label={company.name}>
          <Image src={company.logo!} alt={company.name} width={754} height={173} className="logo-img h-8 w-auto sm:h-9" priority />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {nav.filter((n) => n.href !== "/contact").map((n) => <Link key={n.href} href={n.href} className="tech transition-colors hover:text-white">{n.label}</Link>)}
          <a href={`tel:${company.phone?.replace(/\s/g, "")}`} className="hidden text-right leading-tight xl:block"><span className="block font-display text-lg tracking-wide">{company.phone}</span><span className="tech block !text-[10px]">{company.city}</span></a>
          <Link href="/contact" className="btn btn-primary !px-5 !py-2.5">Request a quote</Link>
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

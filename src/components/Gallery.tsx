"use client";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { media, mediaCategories, type MediaCategory, type MediaItem } from "@/content/media.generated";

const src = (id: string) => `/work/${id}.webp`;
const th = (id: string) => `/work/${id}-t.webp`;

/** Photo grid + full-screen viewer. Pass `items` to show a fixed set, or `filterable` for category chips. */
export function Gallery({ items, filterable = false, columns = "default" }: { items?: MediaItem[]; filterable?: boolean; columns?: "default" | "tight" | "grid" }) {
  const [cat, setCat] = useState<MediaCategory | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const all = items ?? media;
  const list = useMemo(() => (cat === "all" ? all : all.filter((m) => m.cat === cat)), [all, cat]);
  const counts = useMemo(() => { const c: Record<string, number> = {}; all.forEach((m) => (c[m.cat] = (c[m.cat] || 0) + 1)); return c; }, [all]);
  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", k); const o = document.documentElement.style.overflow; document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.documentElement.style.overflow = o; };
  }, [open, go]);
  const cur = open !== null ? list[open] : null;
  return (
    <div>
      {filterable && (
        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter photos">
          {([["all", "All"], ...Object.entries(mediaCategories)] as [string, string][]).filter(([k]) => k === "all" || counts[k]).map(([k, label]) => (
            <button key={k} role="tab" aria-selected={cat === k} onClick={() => { setCat(k as MediaCategory | "all"); setOpen(null); }}
              className={`tech border px-4 py-2 transition-colors ${cat === k ? "border-accent bg-accent text-[#0b1020]" : "rule hover:border-accent hover:text-accent"}`}>
              {label} <span className={cat === k ? "" : "text-mute"}>{k === "all" ? all.length : counts[k]}</span>
            </button>
          ))}
        </div>
      )}
      <ul className={columns === "grid" ? "grid grid-cols-2 gap-3 md:grid-cols-4" : `gap-3 [column-fill:_balance] ${columns === "tight" ? "columns-2 md:columns-4" : "columns-2 md:columns-3 xl:columns-4"}`}>
        {list.map((m, i) => (
          <li key={m.id} className={columns === "grid" ? "" : "mb-3 break-inside-avoid"}>
            <button onClick={() => setOpen(i)} className="photo-zoom group relative block w-full overflow-hidden" style={{ background: m.bg, aspectRatio: columns === "grid" ? "4/3" : `${m.w}/${m.h}` }} aria-label={`Open photo: ${m.alt}`}>
              <Image src={th(m.id)} alt={m.alt} fill sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw" className="object-cover" loading="lazy" />
              <span className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/80 to-transparent p-3 text-left text-xs text-white transition-transform group-hover:translate-y-0">{mediaCategories[m.cat]}</span>
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <div className="theme-night fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={cur.alt} onClick={() => setOpen(null)}>
          <button className="tech absolute right-5 top-5 z-10 border border-white/30 px-4 py-2 text-white" onClick={() => setOpen(null)}>Close ✕</button>
          <button className="tech absolute left-3 top-1/2 z-10 -translate-y-1/2 border border-white/30 px-4 py-3 text-white" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo">←</button>
          <button className="tech absolute right-3 top-1/2 z-10 -translate-y-1/2 border border-white/30 px-4 py-3 text-white" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo">→</button>
          <figure className="flex max-h-full max-w-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <Image key={cur.id} src={src(cur.id)} alt={cur.alt} width={cur.w} height={cur.h} sizes="100vw" className="max-h-[82svh] w-auto max-w-[92vw] object-contain" priority />
            <figcaption className="mt-4 max-w-2xl text-center text-sm text-white/80"><span className="tech mr-3 text-accent">{mediaCategories[cur.cat]}</span>{cur.alt}<span className="tech ml-3 text-white/40">{(open ?? 0) + 1} / {list.length}</span></figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

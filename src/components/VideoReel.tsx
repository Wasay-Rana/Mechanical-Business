"use client";
import { useRef, useState } from "react";

type V = { id: string; title: string; note: string; src: string; poster: string };

/** Featured player with a playlist. Video is only fetched when the visitor presses play. */
export function VideoReel({ videos }: { videos: V[] }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const v = videos[i];
  const pick = (n: number) => { setI(n); setPlaying(true); requestAnimationFrame(() => ref.current?.play().catch(() => {})); };
  return (
    <div className="grid gap-px bg-[color-mix(in_srgb,var(--color-white)_14%,transparent)] lg:grid-cols-12">
      <div className="bg-ink lg:col-span-8">
        <div className="relative aspect-video bg-black">
          {playing ? (
            <video ref={ref} key={v.src} src={v.src} poster={v.poster} controls autoPlay playsInline preload="metadata" className="absolute inset-0 h-full w-full" />
          ) : (
            <button onClick={() => pick(i)} className="group absolute inset-0 block w-full" aria-label={`Play video: ${v.title}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.poster} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-black/30" />
              <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-2xl text-[#0b1020] transition-transform group-hover:scale-110">▶</span>
            </button>
          )}
        </div>
        <div className="p-6"><p className="tech text-accent">Now showing</p><h3 className="h-display mt-2 text-3xl">{v.title}</h3><p className="mt-2 text-mute">{v.note}</p></div>
      </div>
      <ul className="bg-ink lg:col-span-4">
        {videos.map((x, n) => (
          <li key={x.id} className="rule border-b last:border-b-0">
            <button onClick={() => pick(n)} className={`flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-steel/60 ${n === i ? "bg-steel/60" : ""}`} aria-current={n === i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={x.poster} alt="" loading="lazy" className="aspect-video w-28 shrink-0 object-cover" />
              <span><span className="tech block text-accent">0{n + 1}</span><span className="font-display text-lg uppercase leading-tight">{x.title}</span></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

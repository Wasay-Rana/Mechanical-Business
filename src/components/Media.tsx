import Image from "next/image";
import { showDraft } from "./Draft";

/** Real photo if `src` is set; otherwise a clearly-labelled blueprint placeholder. Never a fake image. */
export function Media({ src, alt, label, className = "", priority = false }: { src: string | null; alt: string; label: string; className?: string; priority?: boolean }) {
  if (src) return <div className={`relative overflow-hidden ${className}`}><Image src={src} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" priority={priority} /></div>;
  return (
    <div role="img" aria-label={alt} className={`blueprint-grid relative flex items-center justify-center border border-silver/20 bg-steel ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full opacity-30" preserveAspectRatio="none"><path d="M0 0L100 100M100 0L0 100" stroke="#36A9E1" strokeWidth=".3" /></svg>
      {showDraft && <span className="tech relative bg-ink/80 px-3 py-2 text-center">Photo needed<br />{label}</span>}
    </div>
  );
}

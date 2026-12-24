import type { Metadata } from "next";
import Image from "next/image";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "About", description: `About ${company.name} and its leadership.` };

export default function About() {
  return (
    <div className="blueprint-grid">
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-40">
        <p className="tech text-accent">About us</p>
        <h1 className="h-display mt-4 text-[2.8rem] leading-none sm:text-6xl md:text-8xl">{company.name}</h1>
        <p className="mt-6 max-w-2xl text-xl text-silver">{company.descriptor} based in Korangi Industrial Area, {company.city}, serving Karachi and its neighbouring industrial areas. {company.tagline}.</p>
        <div className="mt-16 grid items-center gap-12 md:mt-20 md:gap-16 md:grid-cols-[1fr_1.4fr]">
          <div className="brackets glass min-w-0 p-6 sm:p-10">
            <Image src={company.ceo.photo!} alt={`Portrait of ${company.ceo.name}`} width={348} height={348} className="mx-auto aspect-square w-full max-w-[16rem] rounded-full object-cover ring-2 ring-accent/60 ring-offset-8 ring-offset-ink" />
          </div>
          <div>
            <p className="tech text-accent">{company.ceo.title}</p>
            <h2 className="h-display mt-3 text-5xl">{company.ceo.name}</h2>
            <p className="mt-6 text-lg text-silver">As CEO, {company.ceo.name} leads {company.name} with a simple standard: do the work properly, keep every site safe, and stand behind the result.</p>
            <div className="mt-12 grid gap-8 sm:grid-cols-3">
              {[["Quality", "Work built and repaired to specification, checked before handover."], ["Safety", "Every site run under disciplined safety control."], ["Commitment", "Clear communication and accountability from first call to final handover."]].map(([h, b]) => (
                <div key={h}><p className="tech text-accent">{h}</p><p className="mt-3 text-mute">{b}</p></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

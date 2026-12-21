import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/SectionHead";
import { Draft } from "@/components/Draft";
import { services } from "@/content/site";

export const metadata: Metadata = { title: "Services", description: "Mechanical engineering design, fabrication, installation and consultancy." };

export default function Services() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <SectionHead eyebrow="Capabilities" title="Services" />
      <div className="divide-y divide-silver/15 border-y border-silver/15">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="grid gap-4 py-10 transition-colors hover:bg-steel/40 md:grid-cols-[6rem_1fr_2fr]">
            <span className="tech text-accent">0{i + 1}</span>
            <h2 className="font-display text-3xl uppercase">{s.title}{!s.verified && <Draft />}</h2>
            <p className="text-mute">{s.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

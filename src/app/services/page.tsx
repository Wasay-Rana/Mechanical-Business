import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionHead } from "@/components/SectionHead";
import { photo, services } from "@/content/site";

export const metadata: Metadata = { title: "Services", description: "Mechanical piping, fire-fighting, insulation, fabrication, plant repair, steel structures and electrical work in Karachi." };

export default function Services() {
  return (
    <div className="mx-auto max-w-[88rem] px-6 pb-28 pt-36">
      <SectionHead eyebrow="Capabilities" title="Services" intro="Seven service lines, one accountable team." />
      <div className="border-t rule">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="row-link rule grid items-center gap-5 border-b px-2 py-8 md:grid-cols-[5rem_14rem_1fr_1.4fr] md:gap-8">
            <span className="tech text-accent">0{i + 1}</span>
            <div className="relative hidden aspect-[4/3] overflow-hidden bg-steel md:block"><Image src={photo(s.cover)} alt="" fill sizes="224px" className="object-cover" /></div>
            <h2 className="h-display text-3xl md:text-4xl">{s.title}</h2>
            <p className="text-mute">{s.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

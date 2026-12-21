import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SectionHead } from "@/components/SectionHead";
import { projects } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: "Completed mechanical engineering projects." };

export default function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <SectionHead eyebrow="Portfolio" title="Projects" intro="Hospitals, towers and plants, documented from site." />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="group border rule">
            <div className="photo-zoom relative aspect-[4/3] overflow-hidden bg-steel"><Image src={p.image} alt={p.title} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /></div>
            <div className="p-8"><p className="tech text-accent">{p.category} · {p.period}</p><h2 className="h-display mt-3 text-3xl">{p.title}</h2><p className="mt-3 text-mute">{p.summary}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}

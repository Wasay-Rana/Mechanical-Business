import type { Metadata } from "next";
import Link from "next/link";
import { Media } from "@/components/Media";
import { SectionHead } from "@/components/SectionHead";
import { projects } from "@/content/site";

export const metadata: Metadata = { title: "Projects", description: "Completed mechanical engineering projects." };

export default function Projects() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <SectionHead eyebrow="Portfolio" title="Projects" intro="Real work, documented. More projects are added as they are approved for publication." />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="group border border-silver/15">
            <Media src={p.image} alt={p.title} label={`${p.title} — hero photo`} className="aspect-[4/3]" />
            <div className="p-8"><p className="tech text-accent">{p.category} · {p.industry}</p><h2 className="h-display mt-3 text-3xl">{p.title}</h2><p className="mt-3 text-mute">{p.summary}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}

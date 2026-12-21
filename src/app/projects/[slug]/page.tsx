import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Media } from "@/components/Media";
import { Blueprint, type BlueprintKind } from "@/components/Blueprint";
import { projects } from "@/content/site";

const kinds: Record<string, BlueprintKind> = { "port-qasim-plant-repair": "plant-vessel", "aga-khan-project": "duct-layout" };
type P = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug); return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: P) {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug); if (!p) notFound();
  const related = projects.filter((x) => x.slug !== p.slug);
  return (
    <article className="pt-28">
      <header className="mx-auto max-w-7xl px-6 pb-12">
        <p className="tech text-accent">{p.category}</p>
        <h1 className="h-display mt-4 text-5xl md:text-8xl">{p.title}</h1>
        <dl className="mt-10 grid gap-6 text-sm md:grid-cols-3">
          <div><dt className="tech">Industry</dt><dd className="mt-1">{p.industry}</dd></div>
          <div><dt className="tech">Specialty</dt><dd className="mt-1">{p.specialty}</dd></div>
          <div><dt className="tech">Client</dt><dd className="mt-1">{p.client ?? "Confidential"}</dd></div>
        </dl>
      </header>
      <Media src={p.image} alt={p.title} label="Main project photograph" className="mx-auto aspect-[21/9] max-w-7xl" priority />
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-[1fr_2fr]">
        <p className="tech md:sticky md:top-28 md:self-start">Case study</p>
        <div className="space-y-12">{p.sections.map((s) => <section key={s.heading}><h2 className="font-display text-2xl uppercase">{s.heading}</h2><p className="mt-3 text-mute">{s.body}</p></section>)}</div>
      </div>
      {kinds[p.slug] && <section className="mx-auto max-w-7xl px-6 pb-20"><h2 className="tech mb-6">Technical drawing</h2><Blueprint kind={kinds[p.slug]} className="max-w-3xl" /></section>}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <h2 className="tech mb-6">Gallery</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {(p.gallery.length ? p.gallery : [null, null, null]).map((g, i) => <Media key={i} src={g} alt={`${p.title} photo ${i + 1}`} label={`Gallery photo ${i + 1}`} className="aspect-[4/3]" />)}
        </div>
      </section>
      {related.length > 0 && <section className="mx-auto max-w-7xl px-6 pb-28"><h2 className="tech mb-6">Related projects</h2>{related.map((r) => <Link key={r.slug} href={`/projects/${r.slug}`} className="block border-b border-silver/15 py-4 font-display text-2xl uppercase">{r.title}</Link>)}</section>}
    </article>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { projects } from "@/content/site";
import { media } from "@/content/media.generated";

type P = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, openGraph: { images: [p.image] } } : {};
}

export default async function ProjectPage({ params }: P) {
  const { slug } = await params; const p = projects.find((x) => x.slug === slug); if (!p) notFound();
  const related = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const items = p.gallery.map((id) => media.find((m) => m.id === id)).filter((m): m is NonNullable<typeof m> => !!m);
  return (
    <article>
      <header className="theme-night relative flex min-h-[78svh] items-end overflow-hidden bg-ink pb-14 pt-40">
        <Image src={p.image} alt={p.title} fill priority sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[88rem] px-6">
          <p className="tech text-accent">{p.category} · {p.period}</p>
          <h1 className="h-display mt-4 max-w-5xl text-[2.6rem] leading-[0.95] sm:text-6xl md:text-8xl">{p.title}</h1>
          <dl className="mt-10 grid gap-6 text-sm sm:grid-cols-3 md:max-w-4xl">
            <div><dt className="tech">Client</dt><dd className="mt-1 text-white">{p.client ?? "Confidential"}</dd></div>
            <div><dt className="tech">Sector</dt><dd className="mt-1 text-white">{p.industry}</dd></div>
            <div><dt className="tech">Speciality</dt><dd className="mt-1 text-white">{p.specialty}</dd></div>
          </dl>
        </div>
      </header>
      <div className="mx-auto grid max-w-[88rem] gap-16 px-6 py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="tech mb-8 text-accent">Case study</p>
          <p className="max-w-3xl text-2xl leading-relaxed text-silver">{p.summary}</p>
          <div className="mt-14 space-y-12">{p.sections.map((s, i) => <section key={s.heading}><p className="tech text-accent">0{i + 1}</p><h2 className="h-display mt-2 text-3xl">{s.heading}</h2><p className="mt-3 max-w-2xl text-mute">{s.body}</p></section>)}</div>
        </div>
        <aside className="lg:col-span-5"><div className="glass brackets p-8 lg:sticky lg:top-28">
          <p className="tech text-accent">Scope of work</p>
          <ul className="mt-5">{p.scope.map((x) => <li key={x} className="rule border-b py-3">{x}</li>)}</ul>
          <Link href="/contact" className="btn btn-primary mt-8 w-full justify-center">Discuss a similar project</Link>
        </div></aside>
      </div>
      {items.length > 0 && <section className="mx-auto max-w-[88rem] px-6 pb-24"><h2 className="tech mb-8 text-accent">Project photographs · {items.length}</h2><Gallery items={items} columns="tight" /></section>}
      {related.length > 0 && <section className="section-alt py-20"><div className="mx-auto max-w-[88rem] px-6"><h2 className="tech mb-6 text-accent">More projects</h2>{related.map((r) => <Link key={r.slug} href={`/projects/${r.slug}`} className="row-link rule flex items-baseline justify-between border-b px-2 py-6 font-display text-3xl uppercase md:text-5xl">{r.title}<span className="tech">→</span></Link>)}</div></section>}
    </article>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { byCategory, photo, projects, services } from "@/content/site";

type P = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); return s ? { title: s.title, description: s.summary, openGraph: { images: [photo(s.cover)] } } : {};
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); if (!s) notFound();
  const items = byCategory(s.category).slice(0, 16);
  const related = projects.filter((p) => p.gallery.some((id) => id.startsWith(s.category))).slice(0, 2);
  return (
    <div>
      <header className="theme-night relative flex min-h-[64svh] items-end overflow-hidden bg-ink pb-14 pt-40">
        <Image src={photo(s.cover)} alt={s.title} fill priority sizes="100vw" className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
        <div className="relative mx-auto w-full max-w-[88rem] px-6"><p className="tech text-accent">Service</p><h1 className="h-display mt-4 max-w-4xl text-[2.6rem] leading-none sm:text-6xl md:text-8xl">{s.title}</h1></div>
      </header>
      <div className="mx-auto grid max-w-[88rem] gap-14 px-6 py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="max-w-3xl text-2xl leading-relaxed text-silver">{s.description}</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div><h2 className="tech mb-4 text-accent">What we do</h2><ul>{s.capabilities.map((c) => <li key={c} className="rule border-b py-3">{c}</li>)}</ul></div>
            <div><h2 className="tech mb-4 text-accent">Where</h2><ul>{s.applications.map((c) => <li key={c} className="rule border-b py-3">{c}</li>)}</ul></div>
          </div>
          <Link href="/contact" className="btn btn-primary mt-12">Enquire about this service</Link>
        </div>
        {related.length > 0 && <aside className="lg:col-span-5"><p className="tech mb-4 text-accent">Seen in our projects</p>{related.map((r) => <Link key={r.slug} href={`/projects/${r.slug}`} className="row-link rule block border-b px-2 py-5"><span className="h-display text-2xl">{r.title}</span><span className="tech mt-1 block">{r.client ?? r.industry}</span></Link>)}</aside>}
      </div>
      {items.length > 0 && <section className="mx-auto max-w-[88rem] px-6 pb-28"><h2 className="tech mb-8 text-accent">From our sites</h2><Gallery items={items} columns="tight" /></section>}
    </div>
  );
}

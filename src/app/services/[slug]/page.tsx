import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Draft } from "@/components/Draft";
import { services } from "@/content/site";

type P = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); return s ? { title: s.title, description: s.summary } : {};
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); if (!s) notFound();
  return (
    <div className="mx-auto max-w-5xl px-6 pb-28 pt-36">
      <p className="tech text-accent">Service{!s.verified && <Draft />}</p>
      <h1 className="h-display mt-4 text-5xl md:text-7xl">{s.title}</h1>
      <p className="mt-8 text-xl text-silver">{s.description}</p>
      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <div><h2 className="tech mb-4 text-accent">Technical capabilities</h2><ul className="space-y-2">{s.capabilities.map((c) => <li key={c} className="border-b border-silver/15 py-2">{c}</li>)}</ul></div>
        <div><h2 className="tech mb-4 text-accent">Applications</h2><ul className="space-y-2">{s.applications.map((c) => <li key={c} className="border-b border-silver/15 py-2">{c}</li>)}</ul></div>
      </div>
      <Link href="/contact" className="btn btn-primary mt-16">Enquire about this service</Link>
    </div>
  );
}

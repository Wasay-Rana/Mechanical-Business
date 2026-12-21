import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blueprint, type BlueprintKind } from "@/components/Blueprint";
import { services } from "@/content/site";

type P = { params: Promise<{ slug: string }> };
const kinds: Record<string, BlueprintKind> = { "civil-construction": "civil-frame", "plant-repair-maintenance": "plant-vessel", "fabrication-welding": "weld-detail", "mechanical-design": "duct-joint", "installation-project-execution": "duct-layout" };
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); return s ? { title: s.title, description: s.summary } : {};
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug); if (!s) notFound();
  return (
    <div className="mx-auto max-w-[88rem] px-6 pb-28 pt-36">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="tech text-accent">Service</p>
          <h1 className="h-display mt-4 text-[2.8rem] leading-none sm:text-6xl md:text-7xl">{s.title}</h1>
          <p className="mt-8 text-xl text-silver">{s.description}</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div><h2 className="tech mb-4 text-accent">Technical capabilities</h2><ul>{s.capabilities.map((c) => <li key={c} className="rule border-b py-3">{c}</li>)}</ul></div>
            <div><h2 className="tech mb-4 text-accent">Applications</h2><ul>{s.applications.map((c) => <li key={c} className="rule border-b py-3">{c}</li>)}</ul></div>
          </div>
          <Link href="/contact" className="btn btn-primary mt-12">Enquire about this service</Link>
        </div>
        <div className="lg:col-span-6">{kinds[s.slug] && <Blueprint kind={kinds[s.slug]} />}</div>
      </div>
    </div>
  );
}

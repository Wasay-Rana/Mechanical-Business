import type { Metadata } from "next";
import { SectionHead } from "@/components/SectionHead";
import { Draft } from "@/components/Draft";

export const metadata: Metadata = { title: "Technology & Quality", description: "Engineering software, equipment and quality processes." };

const blocks = ["Engineering software", "Manufacturing equipment", "Quality-control & inspection", "Certifications & standards"];

export default function Tech() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <SectionHead eyebrow="Capability" title="Technology & quality" intro="No certification or standard will be shown without documentary evidence." />
      <div className="grid gap-px bg-silver/10 md:grid-cols-2">
        {blocks.map((b) => <div key={b} className="bg-ink p-10"><h2 className="font-display text-2xl uppercase">{b}</h2><p className="mt-3 text-mute">To be supplied by the company. <Draft>Add verified details</Draft></p></div>)}
      </div>
    </div>
  );
}

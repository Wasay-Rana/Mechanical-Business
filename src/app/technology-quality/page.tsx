import type { Metadata } from "next";
import { Blueprint } from "@/components/Blueprint";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = { title: "Technology & Quality", description: "How we plan, fabricate, inspect and hand over engineering work." };

const blocks = [
  ["Engineering & drawings", "Work starts from clear drawings and a checked scope, so fabrication and site crews build the same thing."],
  ["Fabrication & welding", "Controlled cutting, fit-up and welding of steel and ductwork, with attention to joint preparation and finish."],
  ["Inspection", "Visual and dimensional checks at each stage, so problems are caught early and not at handover."],
  ["Site safety", "Method planning, safe access and supervision on every site, from plant rooms to plant repair."],
];

export default function Tech() {
  return (
    <div className="mx-auto max-w-[88rem] px-6 pb-28 pt-36">
      <SectionHead eyebrow="Capability" title="Technology & quality" intro="Quality is a sequence, not a final check. This is how work moves through us." />
      <div className="grid gap-12 lg:grid-cols-2">
        <Blueprint kind="qa-flow" />
        <Blueprint kind="duct-joint" />
      </div>
      <div className="mt-16 grid gap-px md:grid-cols-2">
        {blocks.map(([h, b], i) => <div key={h} className="rule border p-10"><span className="tech text-accent">/ 0{i + 1}</span><h2 className="h-display mt-4 text-4xl">{h}</h2><p className="mt-4 text-mute">{b}</p></div>)}
      </div>
    </div>
  );
}

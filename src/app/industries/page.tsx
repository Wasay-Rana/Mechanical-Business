import type { Metadata } from "next";
import { SectionHead } from "@/components/SectionHead";
import { Draft } from "@/components/Draft";
import { industries } from "@/content/site";

export const metadata: Metadata = { title: "Industries", description: "Industries served by our mechanical engineering work." };

export default function Industries() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <SectionHead eyebrow="Sectors" title="Industries" intro="Only sectors supported by completed work will be published." />
      <div className="divide-y divide-silver/15 border-y border-silver/15">
        {industries.map((x) => <div key={x.title} className="py-10"><h2 className="font-display text-3xl uppercase">{x.title}{!x.verified && <Draft />}</h2><p className="mt-2 text-mute">{x.note}</p></div>)}
      </div>
    </div>
  );
}

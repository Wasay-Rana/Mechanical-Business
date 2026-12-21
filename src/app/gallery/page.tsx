import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { VideoReel } from "@/components/VideoReel";
import { SectionHead } from "@/components/SectionHead";
import { media } from "@/content/media.generated";
import { videos } from "@/content/site";

export const metadata: Metadata = { title: "Gallery", description: "Photos and videos of Axion's mechanical, fire-fighting, fabrication and construction work on site in Karachi." };

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-[88rem] px-6 pb-28 pt-36">
      <SectionHead eyebrow="Gallery" title="Our work, on site" intro={`${media.length} photographs from our sites and workshop, and the films that show how we work.`} />
      <Gallery filterable />
      <div className="mt-28"><SectionHead eyebrow="Films" title="In motion" intro="Safety, site work and the Axion story." /><VideoReel videos={videos} /></div>
    </div>
  );
}

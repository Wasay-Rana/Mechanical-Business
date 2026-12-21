import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { FlyThrough } from "@/components/FlyThrough";
import { Stats } from "@/components/Stats";
import { Ticker } from "@/components/Ticker";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { ProcessRail } from "@/components/ProcessRail";
import { AssemblyViewer } from "@/components/AssemblyViewer";
import { Blueprint } from "@/components/Blueprint";
import { Gallery } from "@/components/Gallery";
import { VideoReel } from "@/components/VideoReel";
import { media } from "@/content/media.generated";
import { Magnetic } from "@/components/Magnetic";
import { SectionHead } from "@/components/SectionHead";
import { company, industries, photo, processSteps, projects, services, videos } from "@/content/site";

const wall = ["mechanical-13","fire-90","insulation-75","plant-62","fabrication-58","steel-320","fire-30","mechanical-72","fabrication-330","safety-1","plant-64","insulation-102"].map((id) => media.find((m) => m.id === id)).filter((m): m is NonNullable<typeof m> => !!m);

export default function Home() {
  return (
    <>
      <Hero />
      <FlyThrough />
      <Stats />
      <Ticker />

      {/* 01 — WHO WE ARE */}
      <section className="mx-auto grid max-w-[88rem] gap-14 px-6 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="tech mb-6 text-accent"><span className="mr-3 text-mute">/ 01</span>Who we are</p>
            <h2 className="h-display text-[2.6rem] sm:text-6xl md:text-7xl">Built on quality, safety and commitment.</h2>
            <p className="mt-10 max-w-2xl text-xl leading-relaxed text-silver">{company.name} is a {company.descriptor.toLowerCase()} and civil contractor based in {company.city}. We build, repair and restore, from construction sites to industrial plant equipment, and we stay accountable from first inspection to final handover.</p>
            <p className="mt-6 max-w-2xl text-mute">Every project is run on three commitments: <span className="text-white">quality</span> in the work, <span className="text-white">safety</span> on site, and <span className="text-white">commitment</span> to the client.</p>
            <Link href="/about" className="btn btn-ghost mt-10">About the company</Link>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="lg:col-span-5">
          <figure className="brackets glass p-8 text-center md:p-10">
            <Image src={company.ceo.photo!} alt={`Portrait of ${company.ceo.name}, ${company.ceo.title}`} width={348} height={348} className="mx-auto aspect-square w-56 rounded-full object-cover ring-2 ring-accent/60 ring-offset-8 ring-offset-ink md:w-64" />
            <figcaption className="mt-8"><p className="h-display text-4xl">{company.ceo.name}</p><p className="tech mt-3 text-accent">{company.ceo.title}</p></figcaption>
          </figure>
        </Reveal>
      </section>

      {/* 02 — CATALOGUE OF SERVICES */}
      <section className="section-alt py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="02" eyebrow="What we do" title="Service lines" intro="Piping, fire-fighting, insulation, fabrication, plant repair, steel and electrical: delivered by one accountable team." />
          <div className="grid gap-px bg-[color-mix(in_srgb,var(--color-white)_14%,transparent)] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => {
                            return (
                <Reveal key={s.slug} delay={(i % 3) * 0.07} className="bg-ink">
                  <Link href={`/services/${s.slug}`} className="group flex h-full flex-col">
                    <div className="photo-zoom relative aspect-[4/3] overflow-hidden bg-steel">
                      <Image src={photo(s.cover)} alt={s.title} fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
                      <span className="num absolute left-4 top-3 text-5xl text-white/90 mix-blend-difference">0{i + 1}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h3 className="h-display text-3xl">{s.title}</h3>
                      <p className="mt-3 flex-1 text-mute">{s.summary}</p>
                      <p className="tech mt-6 flex items-center gap-3 transition-transform group-hover:translate-x-2">View <span className="text-accent">→</span></p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
            <Reveal delay={0.14} className="bg-accent text-[#0b1020] lg:col-span-2">
              <Link href="/contact" className="group flex h-full min-h-[18rem] flex-col justify-between p-8 sm:col-span-1">
                <p className="tech !text-[#0b1020]/70">Not sure which fits?</p>
                <div><h3 className="h-display text-4xl md:text-5xl">Tell us about your project</h3><p className="tech mt-6 !text-[#0b1020] transition-transform group-hover:translate-x-2">Request a quote →</p></div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 — PROJECTS */}
      <section className="py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="03" eyebrow="Selected work" title="Projects" intro="Hospitals, towers and plants across Karachi, documented from site." />
          <div className="space-px">
            {projects.map((p, i) => (
              <Reveal key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group grid gap-8 border-t rule py-10 md:grid-cols-12 md:gap-12 md:py-14">
                  <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                    <div className="photo-zoom brackets relative aspect-[4/3] overflow-hidden bg-steel">
                      {p.image && <Parallax><Image src={p.image} alt={p.title} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" /></Parallax>}
                    </div>
                  </div>
                  <div className="flex flex-col justify-between md:col-span-5">
                    <div>
                      <p className="tech text-accent"><span className="mr-3 text-mute">/ 0{i + 1}</span>{p.category}</p>
                      <h3 className="h-display mt-6 text-5xl md:text-6xl">{p.title}</h3>
                      <p className="mt-6 text-mute">{p.summary}</p>
                    </div>
                    <p className="tech mt-10 flex items-center gap-3 transition-transform group-hover:translate-x-2">View project <span className="text-accent">→</span></p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — FILMS */}
      <section className="border-t rule py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="04" eyebrow="Films" title="Axion in motion" intro="Our safety standards, our crews on site, our story." />
          <VideoReel videos={videos} />
        </div>
      </section>

      {/* 05 — INTERACTIVE ASSEMBLY (3D) */}
      <section className="border-t rule pb-24 md:pb-36">
        <div className="mx-auto max-w-[88rem] px-6 pt-24 md:pt-36">
          <SectionHead index="05" eyebrow="Inspect" title="Explore an assembly" intro="Drag to rotate, slide to take it apart, hover a part to identify it. The kind of mechanical joint we install and repair, taken apart so you can see every component." />
          <AssemblyViewer />
        </div>
      </section>

      {/* 05 — DRAWING BOARD */}
      <section className="section-alt py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="06" eyebrow="Drawing board" title="Engineered before it is built" intro="Joints, vessels, welds and routes are drawn and checked first. Watch each sheet draw itself." />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"><Blueprint kind="duct-joint" /><Blueprint kind="plant-vessel" /><Blueprint kind="weld-detail" /></div>
        </div>
      </section>

      {/* 06 — PROCESS */}
      <section className="pt-24 md:pt-0">
        <ProcessRail steps={processSteps} head={<SectionHead index="07" eyebrow="Engineering process" title="From brief to handover" />} />
        <div className="pb-24 md:pb-32" />
      </section>

      {/* 07 — SECTORS */}
      <section className="section-alt py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="08" eyebrow="Sectors" title="Karachi-based. Working across Pakistan." intro="Hospitals, towers, plants and factories, wherever the job is." />
          <ul className="border-t rule">
            {industries.map((x, i) => (
              <li key={x.title} className="rule border-b">
                <Link href="/industries" className="row-link grid items-baseline gap-3 px-2 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                  <span className="tech text-accent md:col-span-1">/ 0{i + 1}</span>
                  <h3 className="h-display text-3xl md:col-span-5 md:text-5xl">{x.title}</h3>
                  <p className="text-mute md:col-span-5">{x.note}</p>
                  <span className="tech md:col-span-1 md:text-right">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 — ON SITE */}
      <section className="mx-auto max-w-[88rem] px-6 py-24 md:py-36">
        <SectionHead index="09" eyebrow="On site" title="Our people & work" intro="From the workshop floor to the plant room." />
        <Gallery items={wall} columns="grid" />
        <div className="mt-12 text-center"><Link href="/gallery" className="btn btn-ghost">See all {media.length} photos &amp; films →</Link></div>
      </section>

      {/* CONTACT BAND */}
      <section className="theme-night relative overflow-hidden bg-[#0b1020] py-24 md:py-36">
        <div className="blueprint-grid absolute inset-0 opacity-60" aria-hidden />
        <div className="relative mx-auto grid max-w-[88rem] gap-14 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="tech mb-6 text-accent">Start a conversation</p>
            <h2 className="h-display text-[2.8rem] leading-none sm:text-7xl md:text-[7rem]">Let&apos;s build something <span className="text-accent">extraordinary.</span></h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Magnetic><Link href="/contact" className="btn btn-primary">Discuss your project</Link></Magnetic>
              <Magnetic><Link href="/projects" className="btn btn-ghost !text-white">View projects</Link></Magnetic>
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <ul className="border-t border-white/15">
              <li className="border-b border-white/15 py-6"><p className="tech">Call</p><a href={`tel:${company.phone?.replace(/\s/g, "")}`} className="h-display mt-2 block text-4xl hover:text-accent md:text-5xl">{company.phone}</a></li>
              <li className="border-b border-white/15 py-6"><p className="tech">WhatsApp</p><a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="h-display mt-2 block text-3xl hover:text-accent">Message us directly →</a></li>
              <li className="border-b border-white/15 py-6"><p className="tech">Office</p><p className="h-display mt-2 text-3xl">{company.city}</p></li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

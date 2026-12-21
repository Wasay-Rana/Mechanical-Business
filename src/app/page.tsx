import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";
import { Reveal } from "@/components/Reveal";
import { Parallax } from "@/components/Parallax";
import { ProcessRail } from "@/components/ProcessRail";
import { AssemblyViewer } from "@/components/AssemblyViewer";
import { Blueprint } from "@/components/Blueprint";
import { Magnetic } from "@/components/Magnetic";
import { SectionHead } from "@/components/SectionHead";
import { Media } from "@/components/Media";
import { Draft } from "@/components/Draft";
import { company, industries, processSteps, projects, services, siteGallery } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />

      {/* 01 — WHO WE ARE */}
      <section className="mx-auto grid max-w-[88rem] gap-14 px-6 py-24 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="tech mb-6 text-accent"><span className="mr-3 text-mute">/ 01</span>Who we are</p>
            <h2 className="h-display text-[2.6rem] sm:text-6xl md:text-7xl">Built on quality, safety and commitment.</h2>
            <p className="mt-10 max-w-2xl text-xl leading-relaxed text-silver">{company.name} is a {company.descriptor.toLowerCase()} and civil contractor based in {company.city}. We build, repair and restore, from construction sites to industrial plant equipment, and we stay accountable from first inspection to final handover.</p>
            <p className="mt-6 max-w-2xl text-mute">Every project is run on three commitments: <span className="text-white">quality</span> in the work, <span className="text-white">safety</span> on site, and <span className="text-white">commitment</span> to the client. <Draft>Owner to refine</Draft></p>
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

      {/* 02 — PROJECTS (paper section) */}
      <section className="section-alt py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="02" eyebrow="Selected work" title="Projects" intro="Real sites and real equipment. Full case studies are published as each project is approved." />
          <div className="space-y-px">
            {projects.map((p, i) => (
              <Reveal key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group grid gap-8 border-t rule py-10 md:grid-cols-12 md:gap-12 md:py-14">
                  <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                    <div className="photo-zoom relative aspect-[4/3] overflow-hidden bg-steel">
                      {p.image ? <Parallax><Image src={p.image} alt={p.title} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" /></Parallax> : <Media src={null} alt={p.title} label={`${p.title} — hero photo`} className="absolute inset-0" />}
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

      {/* 03 — SERVICES */}
      <section className="py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="03" eyebrow="Capabilities" title="What we do" />
          <ul className="border-t rule">
            {services.map((s, i) => (
              <li key={s.slug} className="border-b rule">
                <Link href={`/services/${s.slug}`} className="row-link grid items-center gap-3 px-2 py-8 transition-[padding] duration-500 hover:px-6 md:grid-cols-12 md:gap-8 md:py-10">
                  <span className="num text-mute md:col-span-1">0{i + 1}</span>
                  <h3 className="h-display text-3xl md:col-span-5 md:text-5xl">{s.title}{!s.verified && <Draft />}</h3>
                  <p className="text-mute md:col-span-5">{s.summary}</p>
                  <span className="hidden text-right text-2xl md:col-span-1 md:block">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — INTERACTIVE ASSEMBLY (3D) */}
      <section className="border-t rule pb-24 md:pb-36">
        <div className="mx-auto max-w-[88rem] px-6 pt-24 md:pt-36">
          <SectionHead index="04" eyebrow="Inspect" title="Explore an assembly" intro="Drag to rotate, slide to take it apart, hover a part to identify it. The kind of mechanical joint we install and repair, taken apart so you can see every component." />
          <AssemblyViewer />
        </div>
      </section>

      {/* 05 — DRAWING BOARD */}
      <section className="border-t rule py-24 md:py-36">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="05" eyebrow="Drawing board" title="Engineered before it is built" intro="Joints, vessels, welds and routes are drawn and checked first. Watch each sheet draw itself." />
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            <Blueprint kind="duct-joint" /><Blueprint kind="plant-vessel" /><Blueprint kind="weld-detail" />
          </div>
        </div>
      </section>

      {/* 06 — PROCESS (pinned horizontal rail on desktop) */}
      <section className="section-alt pt-24 md:pt-36">
        <div className="mx-auto max-w-[88rem] px-6"><SectionHead index="06" eyebrow="Engineering process" title="From brief to handover" /></div>
        <ProcessRail steps={processSteps} />
        <p className="mx-auto max-w-[88rem] px-6 pb-24 pt-6"><Draft>Adapt to actual workflow</Draft></p>
      </section>

      {/* 05 — ON SITE */}
      <section className="mx-auto max-w-[88rem] px-6 py-24 md:py-36">
        <SectionHead index="07" eyebrow="On site" title="Our people & work" intro="Recognising the teams who deliver. Photos from the company's own site records." />
        <div className="grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[260px] md:grid-cols-4">
          {siteGallery.map((g, i) => (
            <div key={g.src} className={`photo-zoom relative overflow-hidden ${i === 0 ? "md:col-span-2 md:row-span-2" : ""} ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}>
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover" />
            </div>
          ))}
        </div>
        <p className="mt-4"><Draft>Replace with higher-resolution originals</Draft></p>
      </section>

      {/* 06 — SECTORS */}
      <section className="border-t rule py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6">
          <SectionHead index="08" eyebrow="Industries" title="Sectors we serve" />
          <ul className="grid gap-px md:grid-cols-3">
            {industries.map((x, i) => <li key={x.title} className="rule border p-8 md:p-10"><span className="tech text-accent">/ 0{i + 1}</span><h3 className="h-display mt-6 text-3xl md:text-4xl">{x.title}{!x.verified && <Draft />}</h3></li>)}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="section-alt relative overflow-hidden py-28 text-center md:py-44">
        <p className="tech mb-6 text-accent">Start a conversation</p>
        <h2 className="h-display mx-auto max-w-6xl px-6 text-[3rem] leading-none sm:text-7xl md:text-[8.5rem]">Let&apos;s build something <span className="text-accent">extraordinary.</span></h2>
        <div className="mt-12 flex flex-col items-center justify-center gap-3 px-6 sm:flex-row sm:gap-4">
          <Magnetic><Link href="/contact" className="btn btn-primary">Discuss your project</Link></Magnetic>
          {company.whatsapp && <a href={`https://wa.me/${company.whatsapp}`} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">WhatsApp {company.phone}</a>}
        </div>
      </section>
    </>
  );
}

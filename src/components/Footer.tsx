import Image from "next/image";
import Link from "next/link";
import { company, nav, services } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-silver/10 bg-steel/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Image src={company.logo!} alt={company.name} width={754} height={173} className="logo-img h-10 w-auto" />
          <p className="mt-4 max-w-md text-mute">{company.descriptor} serving Karachi and its neighbouring industrial areas. {company.tagline}.</p>
          <p className="mt-6 flex"><a className="tech hover:text-white" href={company.facebook} target="_blank" rel="noopener noreferrer">Facebook ↗</a><a className="tech ml-6 hover:text-white" href={company.youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a></p>
        </div>
        <div>
          <p className="tech mb-4 text-accent">Navigate</p>
          <ul className="space-y-2">{nav.map((n) => <li key={n.href}><Link href={n.href} className="text-mute hover:text-white">{n.label}</Link></li>)}</ul>
        </div>
        <div>
          <p className="tech mb-4 text-accent">Contact</p>
          <ul className="space-y-2 text-mute">
            {company.email && <li><a className="hover:text-white" href={`mailto:${company.email}`}>{company.email}</a></li>}
            <li><a className="hover:text-white" href={`tel:${company.phone?.replace(/\s/g, "")}`}>{company.phone}</a></li>
            {company.address && <li><a className="hover:text-white" href={company.mapUrl} target="_blank" rel="noopener noreferrer">{company.address}, {company.city} ↗</a></li>}
            <li><Link href="/contact" className="text-accent hover:text-white">Discuss your project →</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-silver/10 px-6 pb-24 pt-6 text-center md:pb-6"><p className="tech">© {new Date().getFullYear()} {company.name}. All rights reserved. </p></div>
    </footer>
  );
}

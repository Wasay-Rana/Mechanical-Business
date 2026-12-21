import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionHead } from "@/components/SectionHead";
import { company } from "@/content/site";

export const metadata: Metadata = { title: "Contact & project enquiry", description: "Send a project enquiry with drawings and requirements." };

export default function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-28 pt-36">
      <SectionHead eyebrow="Contact" title="Discuss your project" />
      <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
        <EnquiryForm />
        <aside className="space-y-6 text-mute">
          {company.whatsapp && <p><a className="btn btn-ghost" href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>}
          {company.email && <p className="tech">{company.email}</p>}
          <p className="tech"><a href={`tel:${company.phone?.replace(/\s/g, "")}`} className="hover:text-white">{company.phone}</a></p>
          <p className="tech">{company.address ? <a href={company.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">{company.address}, {company.city} ↗</a> : company.city}</p>
          <p className="tech"><a href={company.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white">YouTube ↗</a></p>
        </aside>
      </div>
    </div>
  );
}

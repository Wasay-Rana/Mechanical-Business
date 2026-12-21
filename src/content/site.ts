/**
 * SINGLE SOURCE OF TRUTH FOR SITE CONTENT.
 *
 * `verified: true`  -> supplied by the owner in the brief (safe to show as fact).
 * `verified: false` -> DRAFT placeholder. Must be confirmed or replaced before launch.
 *                      A "DRAFT" marker is shown on the page while
 *                      NEXT_PUBLIC_SHOW_DRAFT_MARKERS != "false".
 *
 * Nothing here is scraped: Facebook blocks automated reads and no old-site files were provided.
 * Image fields: put files in /public/images and set e.g. "/images/aga-khan-01.jpg".
 */

export const company = {
  // Name, city, logo and tagline come from the company's public Facebook page ("Axion Professional Solutions | Karachi").
  name: "Axion Professional Solutions",
  shortName: "Axion",
  descriptor: "Mechanical & Engineering Company",
  tagline: "Quality • Safety • Commitment",
  city: "Karachi, Pakistan",
  ceo: { name: "Mr. Shahid Mehmood", title: "Chief Executive Officer", photo: "/images/shahid-mehmood-portrait.png" as string | null, verified: true },
  facebook: "https://www.facebook.com/Mechanicalengineeringcompany/",
  email: null as string | null, // TODO owner
  phone: "+92 304 2750767" as string | null,
  address: null as string | null, // TODO owner (only verified address)
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "923042750767",
  logo: "/images/logo-wordmark-white.png",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

export type Service = {
  slug: string; title: string; summary: string; description: string;
  capabilities: string[]; applications: string[]; verified: boolean;
};

// DRAFT service list - owner must confirm which services are actually provided; delete the rest.
export const services: Service[] = [
  {
    slug: "civil-construction",
    title: "Civil Contracting & Construction",
    summary: "Reliable construction delivered with quality, safety and commitment.",
    description: "Civil contracting and construction works executed to specification, with site safety and quality control at the centre of delivery. (Source: company Facebook bio - add the exact works list.)",
    capabilities: ["Civil works", "Construction execution", "Site safety management"],
    applications: ["Institutional facilities", "Commercial buildings", "Infrastructure"],
    verified: true,
  },
  {
    slug: "plant-repair-maintenance",
    title: "Plant & Equipment Repair",
    summary: "Repair and restoration of industrial plant equipment, including works at the Port Qasim plant.",
    description: "Inspection, repair and restoration of process vessels, ducting and supporting steelwork so that plant equipment returns to safe, reliable service. (Add the exact repair scopes and methods.)",
    capabilities: ["Plant & vessel repair", "Steel repair and fabrication", "Welding", "Inspection and reporting"],
    applications: ["Industrial plants", "Process equipment", "Ducting and structures"],
    verified: true,
  },
  {
    slug: "fabrication-welding",
    title: "Fabrication & Welding",
    summary: "Precision welding and fabrication of mechanical assemblies.",
    description: "Controlled fabrication and welding of mechanical components and structures to specification. (Confirm processes and materials.)",
    capabilities: ["Welding", "Fabrication", "Assembly", "Inspection before dispatch"],
    applications: ["Plant equipment", "Structures", "Custom assemblies"],
    verified: false,
  },
  {
    slug: "mechanical-design",
    title: "Mechanical Design & Drawings",
    summary: "Engineering design, CAD modelling and technical drawings.",
    description: "From concept to fabrication-ready drawings, we turn requirements into buildable mechanical designs.",
    capabilities: ["CAD modelling", "Technical / shop drawings", "Design review"],
    applications: ["Industrial equipment", "Building services", "Custom assemblies"],
    verified: false,
  },
  {
    slug: "installation-project-execution",
    title: "Installation & Project Execution",
    summary: "On-site mechanical installation and coordinated project delivery.",
    description: "Site installation, commissioning support and coordination across trades through to handover.",
    capabilities: ["Mechanical installation", "Commissioning support", "Project coordination"],
    applications: ["Commercial buildings", "Institutional facilities", "Industrial sites"],
    verified: false,
  },
];

export type Project = {
  slug: string; title: string; category: string; industry: string; summary: string;
  specialty: string; client: string | null; image: string | null; gallery: string[];
  sections: { heading: string; body: string }[]; verified: boolean;
};

export const projects: Project[] = [
  {
    slug: "port-qasim-plant-repair",
    title: "Port Qasim Plant Repair",
    category: "Industrial plant repair",
    industry: "Industrial plant, Port Qasim, Karachi (sector to confirm)",
    summary: "Repair works on plant process equipment at Port Qasim: vessels, ducting and supporting steelwork. Detailed scope and results to be supplied by the company.",
    specialty: "Plant & equipment repair (confirm: welding, steel repair, fabrication)",
    client: null,
    image: "/images/port-qasim-plant.jpg",
    gallery: ["/images/port-qasim-plant.jpg"],
    verified: false, // the project and photo are owner-supplied; every detail below is a placeholder
    sections: [
      { heading: "Project overview", body: "PLACEHOLDER - plant owner (if disclosable), what the equipment does, and the company's role." },
      { heading: "Condition & requirements", body: "PLACEHOLDER - condition found on inspection and what the client needed restored." },
      { heading: "Engineering challenges", body: "PLACEHOLDER - access, shutdown window, materials, safety constraints." },
      { heading: "Repair approach", body: "PLACEHOLDER - repair methods, welding procedures, materials used." },
      { heading: "Execution & quality control", body: "PLACEHOLDER - sequence of works, inspection and testing." },
      { heading: "Result", body: "PLACEHOLDER - outcome. Add before/after photographs where genuine. Only include figures the company can document." },
    ],
  },
  {
    slug: "aga-khan-project",
    title: "Aga Khan Project",
    category: "Completed project",
    industry: "Institutional / Healthcare & Education (TO CONFIRM)",
    summary: "A completed project delivered for an Aga Khan institution. Full scope, location and photographs to be supplied by the company.",
    specialty: "TO CONFIRM (e.g. mechanical installation, HVAC, fabrication)",
    client: "Aga Khan (exact entity and permission to name them: TO CONFIRM)",
    image: null,
    gallery: [],
    verified: false, // existence is owner-stated; every detail below is a placeholder
    sections: [
      { heading: "Project overview", body: "PLACEHOLDER - describe the project, its location, size and the company's role." },
      { heading: "Requirements", body: "PLACEHOLDER - what the client needed." },
      { heading: "Engineering challenges", body: "PLACEHOLDER - constraints, site conditions, schedule." },
      { heading: "Solution & approach", body: "PLACEHOLDER - design and engineering approach." },
      { heading: "Execution", body: "PLACEHOLDER - fabrication / installation process, equipment used." },
      { heading: "Result", body: "PLACEHOLDER - outcome. Only include figures the company can document." },
    ],
  },
];

export const siteGallery = [
  { src: "/images/site-ceremony-1.jpg", alt: "Certificate of appreciation presented to a site team member" },
  { src: "/images/site-ceremony-2.jpg", alt: "Site team receiving a certificate of appreciation" },
  { src: "/images/site-ceremony-3.jpg", alt: "Recognition of a site worker on a project" },
  { src: "/images/site-ceremony-4.jpg", alt: "Certificate presentation on site" },
  { src: "/images/site-ceremony-5.jpg", alt: "Site supervisor presenting a certificate of appreciation" },
];

export const industries = [
  { title: "Industrial plants", note: "Port Qasim plant repair works - confirm sector details.", verified: false },
  { title: "Institutional & Healthcare", note: "Linked to the Aga Khan project - confirm.", verified: false },
  { title: "Commercial & Construction", note: "Confirm.", verified: false },
];

export const processSteps = [
  "Consultation", "Requirements analysis", "Engineering & planning", "Design & development",
  "Production / execution", "Inspection & quality assurance", "Delivery & support",
];

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/technology-quality", label: "Technology & Quality" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

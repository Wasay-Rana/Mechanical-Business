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
    description: "Civil contracting and construction works executed to specification, with site safety and quality control at the centre of delivery.",
    capabilities: ["Civil works", "Construction execution", "Site safety management"],
    applications: ["Institutional facilities", "Commercial buildings", "Infrastructure"],
    verified: true,
  },
  {
    slug: "plant-repair-maintenance",
    title: "Plant & Equipment Repair",
    summary: "Repair and restoration of industrial plant equipment, including works at the Port Qasim plant.",
    description: "Inspection, repair and restoration of process vessels, ducting and supporting steelwork so that plant equipment returns to safe, reliable service.",
    capabilities: ["Plant & vessel repair", "Steel repair and fabrication", "Welding", "Inspection and reporting"],
    applications: ["Industrial plants", "Process equipment", "Ducting and structures"],
    verified: true,
  },
  {
    slug: "fabrication-welding",
    title: "Fabrication & Welding",
    summary: "Precision welding and fabrication of mechanical assemblies.",
    description: "Controlled fabrication and welding of mechanical components and structures to specification.",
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
    industry: "Industrial plant · Port Qasim, Karachi",
    summary: "Repair and restoration of process equipment at the Port Qasim plant: a large process vessel, its ducting and supporting steelwork.",
    specialty: "Plant & equipment repair · steel repair · welding",
    client: null,
    image: "/images/port-qasim-plant.jpg",
    gallery: ["/images/port-qasim-plant.jpg"],
    verified: false, // the project and photo are owner-supplied; every detail below is a placeholder
    sections: [
      { heading: "Project overview", body: "Repair works on process equipment at the Port Qasim plant in Karachi, covering a large vertical process vessel with its connected ducting and supporting steelwork." },
      { heading: "Requirements", body: "Equipment exposed to long service and weather needed to be assessed and restored so that it could return to safe, reliable operation." },
      { heading: "Engineering challenges", body: "Working on live industrial plant calls for careful planning around access at height, hot work and the operating schedule of the facility." },
      { heading: "Repair approach", body: "The condition of the vessel, ducting and structure was inspected first; damaged and corroded sections were then cut out, repaired or reinforced with welded steelwork." },
      { heading: "Execution & quality control", body: "Works were carried out in stages under site safety control, with visual and dimensional checks at each stage before the equipment was handed back." },
      { heading: "Result", body: "Restored equipment returned to service, with the structure and ducting made sound for continued operation." },
    ],
  },
  {
    slug: "aga-khan-project",
    title: "Aga Khan Project",
    category: "Completed project",
    industry: "Institutional",
    summary: "A completed project for an Aga Khan institution, including overhead spiral ductwork installed in a production hall.",
    specialty: "Ductwork & mechanical installation",
    client: "Aga Khan",
    image: "/images/aga-khan-project.jpg",
    gallery: ["/images/aga-khan-project.jpg"],
    verified: false, // existence is owner-stated; every detail below is a placeholder
    sections: [
      { heading: "Project overview", body: "A completed engineering project for an Aga Khan institution in Karachi, including the supply and installation of spiral ductwork inside an active production hall." },
      { heading: "Requirements", body: "Ductwork had to be routed overhead around existing services and equipment, supported securely from the structure, and installed without disturbing day-to-day operations." },
      { heading: "Engineering challenges", body: "Coordinating routes with lighting, cable trays and machinery, working at height, and keeping the installation clean and safe inside an operating facility." },
      { heading: "Solution & approach", body: "The duct runs were laid out to suit the hall, fabricated as spiral-wound sections with flanged joints, and hung from the structure on supported hangers." },
      { heading: "Execution", body: "Sections were installed in sequence by trained crews under site safety supervision, with joints checked for alignment and sealing as the run progressed." },
      { heading: "Result", body: "A neat, fully supported overhead duct installation delivered to the client's programme and site safety requirements." },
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
  { title: "Industrial plants", note: "Repair and restoration of plant equipment, including works at the Port Qasim plant.", verified: false },
  { title: "Institutional & Healthcare", note: "Mechanical installation for an Aga Khan institution.", verified: false },
  { title: "Commercial & Construction", note: "Civil contracting and construction works.", verified: false },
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

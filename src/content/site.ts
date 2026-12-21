/**
 * SINGLE SOURCE OF TRUTH FOR SITE CONTENT.
 * Facts here come from the company's own Facebook page export (profile details, post captions) and from the owner.
 * Photos live in /public/work (built by scripts/build-media.mjs) and are listed in media.generated.ts.
 */
import { media, type MediaCategory } from "./media.generated";

export const company = {
  name: "Axion Professional Solutions",
  shortName: "Axion",
  descriptor: "Mechanical & Engineering Company",
  tagline: "Quality • Safety • Commitment",
  city: "Karachi, Pakistan",
  ceo: { name: "Mr. Shahid Mehmood", title: "CEO", photo: "/images/shahid-mehmood-portrait.png" as string | null, verified: true },
  facebook: "https://www.facebook.com/Mechanicalengineeringcompany/",
  youtube: "https://youtube.com/@Axionprofessionalsolutions",
  email: null as string | null,
  phone: "+92 304 2750767" as string | null,
  address: "H-54, Sector 6D, Korangi Industrial Area, Karachi" as string | null,
  mapUrl: "https://www.google.com/maps/search/?api=1&query=H-54+Sector+6D+Korangi+Industrial+Area+Karachi",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "923042750767",
  logo: "/images/logo-wordmark-white.png",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};

/** URL helpers for the processed photo library. */
export const photo = (id: string) => `/work/${id}.webp`;
export const thumb = (id: string) => `/work/${id}-t.webp`;
export const byCategory = (c: MediaCategory) => media.filter((m) => m.cat === c);
export const byProject = (slug: string) => media.filter((m) => m.project === slug);

export type Service = {
  slug: string; title: string; summary: string; description: string;
  capabilities: string[]; applications: string[]; category: MediaCategory; cover: string; verified: boolean;
};

export const services: Service[] = [
  {
    slug: "mechanical-piping-installation", title: "Mechanical Piping & Installation", category: "mechanical", cover: "mechanical-13",
    summary: "Chilled-water, utility and pressure pipelines, valves and plumbing, installed and tested on live sites.",
    description: "We fabricate and install mechanical piping for hospitals, towers and plants: large-bore chilled-water lines, pressure pipelines, valve installations and UPVC / PPR plumbing, coordinated with the other trades on site.",
    capabilities: ["Chilled-water supply and return lines up to 24 inch", "Pressure pipelines and valve installation", "UPVC and PPR plumbing", "Copper piping for freezing / chilled systems", "Pipe supports, hangers and site coordination"],
    applications: ["Hospitals and institutions", "Commercial towers", "Industrial plants"], verified: true,
  },
  {
    slug: "fire-fighting-systems", title: "Fire-fighting Systems", category: "fire", cover: "fire-90",
    summary: "Fire-fighting pipelines, pump rooms and hose-reel systems installed for towers and facilities.",
    description: "Complete fire-fighting pipework installation: pump-room piping, risers and sprinkler runs, hose reel cabinets and painting, delivered to programme and checked before handover.",
    capabilities: ["Fire-fighting pipeline fabrication and installation", "Fire pump room piping", "Sprinkler and hose-reel systems", "Painting and identification of fire lines"],
    applications: ["High-rise towers", "Hospitals", "Commercial and industrial buildings"], verified: true,
  },
  {
    slug: "insulation-cladding", title: "Insulation & Cladding", category: "insulation", cover: "insulation-75",
    summary: "XLPE and fibreglass insulation finished with stainless-steel sheet cladding.",
    description: "Thermal insulation for chilled-water and process lines: Aerofoam XLPE and fibreglass wrap on pipes of every diameter, finished with stainless-steel sheet cladding on pipes, valve boxes and strainer boxes.",
    capabilities: ["Aerofoam XLPE insulation for chilled-water pipes", "Fibreglass insulation wrap", "26-gauge stainless-steel sheet cladding", "Valve-box and strainer-box insulation"],
    applications: ["Chilled-water systems", "Process piping", "Plant rooms"], verified: true,
  },
  {
    slug: "fabrication-welding", title: "Fabrication & Welding", category: "fabrication", cover: "fabrication-58",
    summary: "Stainless and carbon-steel tanks, pressure vessels, skids and pipework made in our own workshop.",
    description: "Workshop fabrication and welding of storage tanks (SS304 / SS316, from 100 to 50,000 litres), pressure vessels, air receivers, skids, silos, filter housings, base frames and chimneys, with controlled welding and inspection before dispatch.",
    capabilities: ["SS304 / SS316 storage and chemical tanks", "Pressure vessels, separators and air receivers", "Process piping skids and spools", "TIG and arc welding, stainless and carbon steel", "Silos, filter housings, base frames, chimneys"],
    applications: ["Pharmaceutical, food and chemical industry", "Oil and gas processing", "General industry"], verified: true,
  },
  {
    slug: "plant-repair-maintenance", title: "Plant Repair & Ductwork", category: "plant", cover: "plant-61",
    summary: "Repair and restoration of plant equipment, plus ductwork installation, including at Port Qasim.",
    description: "Inspection, repair and restoration of process vessels, ducting and supporting steelwork on operating plant, and fabrication-and-welding support for shutdowns. Our works include duct installation at Gamalux Oleochemicals in the Port Qasim Industrial Area.",
    capabilities: ["Plant and vessel repair", "Duct fabrication and installation", "Steel repair and welding", "Shutdown and short-term fabrication jobs"],
    applications: ["Industrial plants", "Process equipment", "Ducting and structures"], verified: true,
  },
  {
    slug: "steel-structures-civil", title: "Steel Structures & Civil Works", category: "steel", cover: "steel-320",
    summary: "Pre-engineered steel buildings, sheds and civil construction.",
    description: "Fabrication and erection of pre-engineered steel buildings (PEB), steel structures and sheds, plus civil contracting and construction works with site safety at the centre of delivery.",
    capabilities: ["Pre-engineered buildings (PEB)", "Steel structures and sheds", "Civil and construction works", "Site safety management"],
    applications: ["Factories and warehouses", "Commercial buildings", "Residential construction"], verified: true,
  },
  {
    slug: "electrical-instrumentation", title: "Electrical & Instrumentation", category: "electrical", cover: "electrical-153",
    summary: "Control panels, power and control cabling, and instrumentation work.",
    description: "Electrical and instrumentation work including control-panel assembly and installation, power and control cable laying and termination, and equipment installation on industrial and commercial sites.",
    capabilities: ["Control panels and cabinets", "Power and control cable laying and termination", "Instrumentation installation", "Equipment installation and commissioning support"],
    applications: ["Industrial plants", "Commercial projects", "Process facilities"], verified: true,
  },
];

export type Project = {
  slug: string; title: string; category: string; industry: string; summary: string;
  specialty: string; client: string | null; period: string; image: string; heroId: string; gallery: string[];
  scope: string[]; sections: { heading: string; body: string }[]; verified: boolean;
};

const ids = (slug: string, max = 24) => byProject(slug).filter((m) => m.hires || true).slice(0, max).map((m) => m.id);

export const projects: Project[] = [
  {
    slug: "aga-khan-project", title: "Aga Khan University Hospital", category: "Mechanical works", heroId: "insulation-75",
    industry: "Healthcare · Karachi", client: "Aga Khan University Hospital", period: "2020 – 2023",
    summary: "Mechanical works for the Aga Khan University Hospital in Karachi: 24-inch chilled-water lines, valve installations, XLPE insulation, fire-fighting pipework and plumbing.",
    specialty: "Chilled-water piping · insulation · plumbing · fire-fighting",
    image: photo("insulation-75"), gallery: [], verified: true,
    scope: ["24\" chilled-water line, MUT mechanical works", "Valve installation on 10\" chilled-water supply lines", "XLPE and fibreglass insulation with SS cladding", "Pressure pipelines", "UPVC and PPR plumbing, WCH project", "Fire-fighting pipework", "Daily toolbox safety meetings"],
    sections: [
      { heading: "Overview", body: "Axion carried out mechanical works at the Aga Khan University Hospital in Karachi over several phases. The first, the MUT mechanical works project, was completed in May 2020, and further chilled-water, plumbing and fire-fighting works followed through 2023." },
      { heading: "Chilled-water piping", body: "Large-bore chilled-water supply lines, including a 24-inch line on the MUT project, were fabricated and installed together with their valves, among them 10-inch valve installations on the supply line." },
      { heading: "Insulation & cladding", body: "Chilled-water lines were insulated with Aerofoam XLPE and fibreglass, then finished with stainless-steel sheet cladding on pipes, valve boxes and strainer boxes." },
      { heading: "Plumbing & fire-fighting", body: "The scope included UPVC and PPR plumbing for the WCH project, pressure pipelines, and fire-fighting pipework, which was painted and identified as part of the work." },
      { heading: "Safety on site", body: "Each working day started with a toolbox meeting on site, so that every crew member was briefed on the job and on first aid before work began." },
    ],
  },
  {
    slug: "emaar-towers-fire-fighting", title: "Emaar Towers Fire-fighting", category: "Fire-fighting", heroId: "fire-90",
    industry: "Commercial towers · Karachi", client: "Emaar Towers", period: "Completed September 2021",
    summary: "Fire-fighting pipework, pump-room piping and hose-reel cabinets installed and completed at Emaar Towers.",
    specialty: "Fire-fighting pipelines · pump room · hose reels",
    image: photo("fire-90"), gallery: [], verified: true,
    scope: ["Fire pump room piping", "Fire-fighting pipelines and risers", "Hose reel cabinets", "Painting and identification"],
    sections: [
      { heading: "Overview", body: "Axion completed the fire-fighting works at Emaar Towers in Karachi in September 2021." },
      { heading: "Scope of work", body: "The works covered the fire pump room and its piping, the fire-fighting pipelines running through the building, and the installation of fire hose reel cabinets." },
      { heading: "Finish", body: "Fire lines were painted and identified as they were completed, leaving a clean installation ready for inspection and handover." },
    ],
  },
  {
    slug: "port-qasim-plant-repair", title: "Port Qasim Plant Repair & Ductwork", category: "Industrial plant", heroId: "plant-61",
    industry: "Industrial plant · Port Qasim Industrial Area", client: "Gamalux Oleochemicals (Pvt) Ltd", period: "2020",
    summary: "Duct installation and repair of process equipment and steelwork at an oleochemicals plant in the Port Qasim Industrial Area.",
    specialty: "Plant repair · ductwork · welding",
    image: "/images/port-qasim-plant.jpg", gallery: [], verified: true,
    scope: ["Duct work installation", "Process vessel and steelwork repair", "Welding and fabrication on site"],
    sections: [
      { heading: "Overview", body: "Axion carried out duct work installation and repair works at Gamalux Oleochemicals (Pvt) Ltd in the Port Qasim Industrial Area, Karachi." },
      { heading: "Working on live plant", body: "Equipment that has been in long service needs careful assessment before repair. Our crews worked with welding and cutting on and around operating plant, under site safety control." },
      { heading: "Execution", body: "Ducting was installed and damaged or corroded sections of vessels and steelwork were repaired and reinforced by welding, so the equipment could return to service." },
    ],
  },
  {
    slug: "stainless-tanks-pressure-vessels", title: "Stainless Tanks & Pressure Vessels", category: "Fabrication", heroId: "fabrication-58",
    industry: "Pharmaceutical · Food · Chemical · Oil & gas", client: null, period: "Ongoing",
    summary: "Stainless-steel storage tanks from 100 to 50,000 litres, plus high-pressure separators and air receivers, fabricated in our workshop.",
    specialty: "SS304 / SS316 tanks · pressure vessels · skids",
    image: photo("fabrication-58"), gallery: [], verified: true,
    scope: ["SS304 and SS316 vertical and cone-bottom tanks", "Chemical storage tanks, 100 to 50,000 litres", "High-pressure vessels (separators)", "Air receivers, silos, filter housings, base frames", "Process piping skids"],
    sections: [
      { heading: "What we build", body: "Our workshop fabricates SS304 and SS316 storage tanks, including a 1,200-litre vertical heavy-duty tank and cone-bottom tanks for oil storage, as well as chemical tanks from 100 to 50,000 litres." },
      { heading: "Pressure vessels", body: "We fabricate high-pressure vessels such as gas separators, along with air receivers, silos, filter housings, base frames and chimneys." },
      { heading: "Welding quality", body: "Tanks and vessels are formed, fitted and welded in house, using TIG and arc welding on stainless and carbon steel, and checked before they leave the workshop." },
    ],
  },
  {
    slug: "steel-buildings-sheds", title: "Steel Buildings & Sheds", category: "Steel structures", heroId: "steel-320",
    industry: "Industrial · Commercial", client: null, period: "2020",
    summary: "Pre-engineered steel buildings (PEB), steel structures and sheds, fabricated and erected.",
    specialty: "PEB · steel structures · sheds",
    image: photo("steel-320"), gallery: [], verified: true,
    scope: ["Pre-engineered building (PEB) fabrication", "Steel structures and sheds", "Cladding and roofing"],
    sections: [
      { heading: "Overview", body: "Axion fabricates and erects pre-engineered steel buildings, steel structures and sheds for industrial and commercial clients." },
      { heading: "Fabrication", body: "Primary steel members are cut, fabricated and painted in the workshop before dispatch to site." },
      { heading: "Erection", body: "Frames are erected and clad on site under safety supervision, giving clear-span halls and sheds ready for use." },
    ],
  },
];
projects.forEach((p) => { p.gallery = p.slug === "stainless-tanks-pressure-vessels" ? media.filter((m) => m.cat === "fabrication").slice(0, 18).map((m) => m.id) : p.slug === "steel-buildings-sheds" ? byCategory("steel").map((m) => m.id) : ids(p.slug); });

export const industries = [
  { title: "Healthcare & Institutions", note: "Chilled-water, plumbing, insulation and fire-fighting works at the Aga Khan University Hospital.", verified: true },
  { title: "Commercial Towers", note: "Fire-fighting systems completed for Emaar Towers.", verified: true },
  { title: "Industrial & Process Plants", note: "Duct installation and plant repair at Port Qasim, plus tanks, vessels and skids.", verified: true },
  { title: "Pharma, Food & Chemical", note: "Stainless-steel tanks and vessels fabricated for hygienic and chemical service.", verified: true },
];

export const videos = [
  { id: "safety", title: "Safety guidelines for Axion engineers", note: "How every Axion crew works on site.", src: "/video/safety-guidelines.mp4", poster: "/video/safety-guidelines.jpg" },
  { id: "company", title: "Axion Professional Solutions", note: "Mechanical and engineering company, Karachi.", src: "/video/axion-company.mp4", poster: "/video/axion-company.jpg" },
  { id: "site", title: "On site: pipework and reinforcement", note: "Pipe laying ahead of a concrete pour.", src: "/video/site-rebar-pipework.mp4", poster: "/video/site-rebar-pipework.jpg" },
  { id: "intro", title: "Axion", note: "Brand film.", src: "/video/axion-intro.mp4", poster: "/video/axion-intro.jpg" },
];

export const processSteps = [
  "Consultation", "Requirements analysis", "Engineering & planning", "Design & development",
  "Production / execution", "Inspection & quality assurance", "Delivery & support",
];

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/technology-quality", label: "Technology & Quality" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

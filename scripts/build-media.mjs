// Builds the web media library from the approved Facebook export selection.
// Input : content-inbox/manifest.json (gid -> original file) — private, git-ignored
// Output: public/work/*.webp (+ thumbs), src/content/media.generated.ts
// Run   : node scripts/build-media.mjs   (from /site; export folder sits next to /site)
import fs from "node:fs"; import path from "node:path"; import sharp from "sharp";
const ROOT = path.resolve(import.meta.dirname, ".."); const EXPORT = fs.readdirSync(path.resolve(ROOT, "..")).map((d) => path.resolve(ROOT, "..", d)).find((d) => path.basename(d).startsWith("facebook-") && fs.statSync(d).isDirectory());
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "content-inbox/manifest.json"), "utf8"));
const byGid = new Map(manifest.map((m) => [m.gid, m]));
const R = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// category -> label; groups: [category, project|null, alt text, gids]
export const CATS = {
  mechanical: "Mechanical & Piping", fire: "Fire-fighting", insulation: "Insulation & Cladding", fabrication: "Fabrication & Welding",
  plant: "Plant Repair & Ductwork", steel: "Steel Structures", civil: "Civil & Construction", electrical: "Electrical & Instrumentation", safety: "Safety & Team",
};
const G = [
  ["mechanical", "aga-khan-project", "Mechanical works at Aga Khan University Hospital, Karachi: chilled-water and utility piping", [13, 14, 15, 16, 17, 18, 19, 20, 21, 11, 12]],
  ["mechanical", "aga-khan-project", "24-inch chilled-water line, Aga Khan University Hospital MUT mechanical works", [72]],
  ["mechanical", "aga-khan-project", "Pressure pipeline installation at Aga Khan University Hospital", [7, 137]],
  ["mechanical", "aga-khan-project", "Valve installation on a 10-inch chilled-water supply line", [136]],
  ["mechanical", "aga-khan-project", "Chilled-water supply pipework", [145, 149, 132]],
  ["insulation", "aga-khan-project", "XLPE insulation on 24-inch chilled-water lines at Aga Khan University Hospital", R(73, 78)],
  ["insulation", null, "Fibreglass insulation with stainless-steel sheet cladding", [101, 102, 103, 133, 140, 144]],
  ["fire", "emaar-towers-fire-fighting", "Fire-fighting pipework and hose reel cabinets installed at Emaar Towers", [30, 31, 32, 33, 34, 35]],
  ["fire", "emaar-towers-fire-fighting", "Fire pump room and fire-fighting pipework at Emaar Towers", [90, 91, 92, 93, 94]],
  ["fire", "emaar-towers-fire-fighting", "Fire safety sprinkler pipework in a building under construction", [314, 315, 316]],
  ["plant", "port-qasim-plant-repair", "Duct work and plant repair at Gamalux Oleochemicals, Port Qasim Industrial Area", [61, 62, 63, 64, 65, 207, 208]],
  ["plant", "port-qasim-plant-repair", "Repair and welding works on industrial plant at Port Qasim", [66, 67, 68, 69, 70, 71]],
  ["fabrication", null, "Stainless-steel storage tanks fabricated by Axion", [58, 243, 327]],
  ["fabrication", null, "High-pressure vessel (separator) fabrication: shells, dished heads and welding", [328, 330, 331, 332, 333]],
  ["fabrication", null, "Fabricated pipe spools, bends and fittings", [95, 96, 97, 98, 99, 100, 118, 142, 220, 141, 171]],
  ["fabrication", null, "Small-bore piping fabrication", [201, 202, 203, 204]],
  ["fabrication", null, "Stainless-steel and carbon-steel welding", [130, 131, 198, 199, 200, 205, 206, 209, 210, 211, 212, 324, 325, 329, 334, 335, 336, 337, 338, 339, 340]],
  ["fabrication", null, "Process piping skids fabricated and ready for dispatch", [301, 303, 304, 306]],
  ["steel", null, "Pre-engineered steel building (PEB) fabrication and erection", [215, 216, 217, 218, 219]],
  ["steel", null, "Steel structures and sheds", [296, 297, 298, 319, 320, 321, 322, 323]],
  ["civil", null, "Civil construction: foundations and structure", [10, 59, 60]],
  ["electrical", null, "Electrical control panel work in Karachi", [153, 154, 155, 295, 346, 237, 238, 240, 123, 178, 182, 161]],
  ["safety", null, "Certificate of appreciation presented to a site team member", [1, 3, 4, 5]],
  ["safety", "aga-khan-project", "Toolbox talk before starting work at the Aga Khan University Hospital site", [22, 23, 24, 25, 26]],
  ["safety", null, "The Axion fabrication team", [302, 305, 307, 308, 309, 310, 311]],
];
const out = []; fs.mkdirSync(path.join(ROOT, "public/work"), { recursive: true });
const used = new Set();
for (const [cat, project, alt, gids] of G) for (const gid of gids) {
  if (used.has(gid)) continue; used.add(gid);
  const m = byGid.get(gid); if (!m) { console.warn("missing", gid); continue; }
  const src = path.join(EXPORT, m.file); const id = `${cat}-${gid}`;
  const img = sharp(src, { failOn: "none" }).rotate(); const meta = await img.metadata();
  const w = meta.width, h = meta.height, long = Math.max(w, h);
  const scale = long > 1600 ? 1600 / long : 1;
  await img.clone().resize(Math.round(w * scale), Math.round(h * scale)).webp({ quality: 80, effort: 5 }).toFile(path.join(ROOT, `public/work/${id}.webp`));
  await img.clone().resize({ width: w >= h ? 640 : 480, withoutEnlargement: true }).webp({ quality: 72 }).toFile(path.join(ROOT, `public/work/${id}-t.webp`));
  const st = await img.clone().resize(1, 1).raw().toBuffer();
  out.push({ id, gid, cat, project, alt, w: Math.round(w * scale), h: Math.round(h * scale), date: m.date, bg: `rgb(${st[0]},${st[1]},${st[2]})`, hires: Math.max(w, h) >= 900 });
}
fs.writeFileSync(path.join(ROOT, "src/content/media.generated.ts"),
  `// AUTO-GENERATED by scripts/build-media.mjs — do not edit.\nexport const mediaCategories = ${JSON.stringify(CATS, null, 2)} as const;\nexport type MediaCategory = keyof typeof mediaCategories;\nexport type MediaItem = { id: string; gid: number; cat: MediaCategory; project: string | null; alt: string; w: number; h: number; date: string | null; bg: string; hires: boolean };\nexport const media: MediaItem[] = ${JSON.stringify(out, null, 1)};\n`);
console.log("built", out.length, "images");

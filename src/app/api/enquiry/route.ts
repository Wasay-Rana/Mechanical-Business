import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILES = 3, MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = new Set(["pdf", "png", "jpg", "jpeg", "dwg", "dxf", "step", "stp", "doc", "docx", "xls", "xlsx"]);
const hits = new Map<string, number[]>(); // in-memory rate limit (per instance). Use Upstash/Redis for multi-instance.

const clean = (v: FormDataEntryValue | null, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const now = Date.now(); const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many enquiries. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (clean(form.get("website"), 50)) return NextResponse.json({ ok: true }); // honeypot: pretend success

  const f = {
    name: clean(form.get("name"), 120), company: clean(form.get("company"), 160), email: clean(form.get("email"), 200),
    phone: clean(form.get("phone"), 40), country: clean(form.get("country"), 80), service: clean(form.get("service"), 120),
    requirements: clean(form.get("requirements"), 500), message: clean(form.get("message"), 5000),
  };
  if (!f.name || f.message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
    return NextResponse.json({ error: "Please provide your name, a valid email and a project description." }, { status: 400 });

  const files = form.getAll("files").filter((x): x is File => x instanceof File && x.size > 0);
  if (files.length > MAX_FILES) return NextResponse.json({ error: `Maximum ${MAX_FILES} files.` }, { status: 400 });
  const attachments: { filename: string; content: string }[] = [];
  for (const file of files) {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED.has(ext) || file.size > MAX_BYTES) return NextResponse.json({ error: `File "${file.name}" is not allowed or exceeds 8 MB.` }, { status: 400 });
    attachments.push({ filename: file.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await file.arrayBuffer()).toString("base64") });
  }

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    console.error("Enquiry NOT delivered: email env vars missing.", { name: f.name });
    return NextResponse.json({ error: "Enquiry delivery is not configured yet. Please email or WhatsApp us directly." }, { status: 503 });
  }

  const rows = Object.entries(f).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: ENQUIRY_FROM_EMAIL, to: [ENQUIRY_TO_EMAIL], reply_to: f.email, subject: `Website enquiry: ${f.name}${f.service ? " - " + f.service : ""}`, html: `<table cellpadding="6">${rows}</table>`, attachments }),
  }).catch(() => null);
  if (!res?.ok) return NextResponse.json({ error: "Could not send your enquiry. Please email or WhatsApp us directly." }, { status: 502 });
  return NextResponse.json({ ok: true });
}

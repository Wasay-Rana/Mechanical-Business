"use client";
import { useState } from "react";
import { services } from "@/content/site";

export function EnquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending"); setMsg("");
    const res = await fetch("/api/enquiry", { method: "POST", body: new FormData(e.currentTarget) }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    if (res?.ok) { setState("ok"); (e.target as HTMLFormElement).reset(); }
    else { setState("error"); setMsg(data?.error ?? "Something went wrong. Please try email or WhatsApp."); }
  }

  if (state === "ok") return <div role="status" className="border border-accent p-8"><p className="h-display text-3xl">Enquiry received.</p><p className="mt-3 text-mute">Thank you. We will respond to you shortly.</p></div>;

  return (
    <form onSubmit={onSubmit} className="grid gap-6 md:grid-cols-2" encType="multipart/form-data">
      <label className="tech">Full name *<input name="name" required maxLength={120} className="field mt-1" autoComplete="name" /></label>
      <label className="tech">Company<input name="company" maxLength={160} className="field mt-1" autoComplete="organization" /></label>
      <label className="tech">Email *<input name="email" type="email" required maxLength={200} className="field mt-1" autoComplete="email" /></label>
      <label className="tech">Phone<input name="phone" type="tel" maxLength={40} className="field mt-1" autoComplete="tel" /></label>
      <label className="tech">Country<input name="country" maxLength={80} className="field mt-1" autoComplete="country-name" /></label>
      <label className="tech">Service required
        <select name="service" className="field mt-1" defaultValue="">
          <option value="">Select…</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Other</option>
        </select>
      </label>
      <label className="tech md:col-span-2">Project description *<textarea name="message" required minLength={10} maxLength={5000} rows={5} className="field mt-1" /></label>
      <label className="tech md:col-span-2">Estimated requirements (size, quantity, timeline)<input name="requirements" maxLength={500} className="field mt-1" /></label>
      <label className="tech md:col-span-2">Attach drawings / PDFs / images (max 3 files, 8 MB each)
        <input name="files" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.dwg,.dxf,.step,.stp,.doc,.docx,.xls,.xlsx" className="mt-2 block w-full text-sm text-mute file:mr-4 file:border file:border-accent file:bg-transparent file:px-4 file:py-2 file:text-white" />
      </label>
      {/* Honeypot: hidden from people, bots fill it */}
      <div className="hidden" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="md:col-span-2">
        <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}</button>
        {state === "error" && <p role="alert" className="mt-4 text-red-300">{msg}</p>}
      </div>
    </form>
  );
}

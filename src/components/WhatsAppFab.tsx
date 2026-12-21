import { company } from "@/content/site";
export function WhatsAppFab() {
  if (!company.whatsapp) return null;
  return (
    <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello, I would like to discuss a project.")}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-3 bg-[#25D366] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#101820] shadow-2xl shadow-black/40 transition-transform hover:-translate-y-1">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-1.9-.1a15 15 0 0 1-6.3-5.2c-.4-.6-1.6-2.2-1.6-4 0-1.7.9-2.5 1.2-2.9.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6l1 2.4c.1.2.1.4 0 .6l-.4.7c-.2.2-.4.4-.2.8.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.600 2.900 1.800.4.2.600.1.800-.1l1-1.200c.2-.3.500-.2.800-.1l2.300 1.100c.3.2.5.2.6.4.1.200.1.800-.1 1.500Z" /></svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

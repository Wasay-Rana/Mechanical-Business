const items = ["Civil contracting", "Plant repair", "Precision welding", "Fabrication", "Construction", "Quality", "Safety", "Commitment"];
export function Ticker() {
  const row = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y rule py-5" aria-hidden>
      <div className="marquee">{row.map((t, i) => <span key={i} className="h-display mx-6 whitespace-nowrap text-2xl text-outline md:text-4xl">{t}<span className="ml-12 text-accent">/</span></span>)}</div>
    </div>
  );
}

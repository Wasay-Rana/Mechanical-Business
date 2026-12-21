import { industries } from "@/content/site";

/** Where we work: Karachi (base) and Port Qasim (plant repair works), drawn on a coordinate plane. Distances are approximate. */
export function GeoPanel() {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <svg viewBox="0 0 640 400" className="blueprint-grid h-auto w-full border rule" fill="none" stroke="currentColor" role="img" aria-label="Map showing Karachi and Port Qasim, about 35 kilometres apart">
          <path d="M0 300 C 80 285, 130 320, 210 305 S 330 270, 400 300 S 540 330, 640 295 V400 H0 Z" fill="var(--color-accent)" fillOpacity=".12" stroke="var(--color-accent)" strokeWidth="1.2" />
          <text x="24" y="372" fontSize="10" fill="var(--color-accent)" stroke="none" style={{ fontFamily: "var(--font-mono)", letterSpacing: ".14em" }}>ARABIAN SEA</text>
          <line x1="170" y1="190" x2="400" y2="222" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="6 6" style={{ animation: "dash 1.6s linear infinite" }} />
          {[["KARACHI", "24.86°N 67.00°E", 170, 190, "Head office"], ["PORT QASIM", "24.78°N 67.34°E", 400, 222, "Plant repair works"]].map(([n, c, x, y, s]) => (
            <g key={n as string}>
              <circle cx={x as number} cy={y as number} r="16" fill="var(--color-accent)" fillOpacity=".15" stroke="none"><animate attributeName="r" values="10;22;10" dur="2.6s" repeatCount="indefinite" /></circle>
              <circle cx={x as number} cy={y as number} r="5" fill="var(--color-accent)" stroke="none" />
              <text x={(x as number) + 14} y={(y as number) - 12} fontSize="13" fill="currentColor" stroke="none" style={{ fontFamily: "var(--font-display)", letterSpacing: ".06em" }}>{n}</text>
              <text x={(x as number) + 14} y={(y as number) + 4} fontSize="9" fill="currentColor" opacity=".7" stroke="none" style={{ fontFamily: "var(--font-mono)" }}>{c}</text>
              <text x={(x as number) + 14} y={(y as number) + 18} fontSize="9" fill="var(--color-accent)" stroke="none" style={{ fontFamily: "var(--font-mono)" }}>{s}</text>
            </g>
          ))}
          <line x1="40" y1="60" x2="140" y2="60" strokeWidth="1.4" /><line x1="40" y1="54" x2="40" y2="66" /><line x1="140" y1="54" x2="140" y2="66" />
          <text x="90" y="48" textAnchor="middle" fontSize="9" fill="currentColor" stroke="none" style={{ fontFamily: "var(--font-mono)" }}>≈ 15 KM</text>
          <path d="M590 70 l10 -26 l10 26 l-10 -7 z" /><text x="600" y="90" textAnchor="middle" fontSize="10" fill="currentColor" stroke="none" style={{ fontFamily: "var(--font-mono)" }}>N</text>
        </svg>
        <p className="tech mt-3">Karachi to Port Qasim: approx. 35 km</p>
      </div>
      <div className="lg:col-span-4">
        <p className="tech mb-4 text-accent">Sectors we serve</p>
        <ul className="border-t rule">
          {industries.map((x, i) => (
            <li key={x.title} className="rule border-b py-5"><span className="tech text-accent">/ 0{i + 1}</span><h3 className="h-display mt-2 text-2xl">{x.title}</h3><p className="mt-1 text-sm text-mute">{x.note}</p></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

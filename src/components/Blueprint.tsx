"use client";
import { useEffect, useId, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type BlueprintKind = "duct-joint" | "plant-vessel" | "civil-frame" | "weld-detail" | "duct-layout" | "qa-flow";

const META: Record<BlueprintKind, { title: string; sheet: string }> = {
  "duct-joint": { title: "FLANGED DUCT JOINT - SECTION", sheet: "M-01" },
  "plant-vessel": { title: "PLANT VESSEL REPAIR - ELEVATION", sheet: "M-02" },
  "civil-frame": { title: "RC FRAME - TYPICAL ELEVATION", sheet: "C-01" },
  "weld-detail": { title: "BUTT WELD - SINGLE-V GROOVE", sheet: "W-01" },
  "duct-layout": { title: "DUCT ROUTING - PLAN VIEW", sheet: "M-03" },
  "qa-flow": { title: "TYPICAL INSPECTION SEQUENCE", sheet: "Q-01" },
};

const T = ({ x, y, children, a = "start", r = 0, s = 9 }: { x: number; y: number; children: React.ReactNode; a?: "start" | "middle" | "end"; r?: number; s?: number }) => (
  <text x={x} y={y} textAnchor={a} fontSize={s} transform={r ? `rotate(${r} ${x} ${y})` : undefined} fill="currentColor" stroke="none" style={{ fontFamily: "var(--font-mono)", letterSpacing: ".08em" }}>{children}</text>
);
const Bubble = ({ x, y, n }: { x: number; y: number; n: string }) => (<g className="dim"><circle className="draw" cx={x} cy={y} r={9} fill="none" /><T x={x} y={y + 3} a="middle" s={9}>{n}</T></g>);
const DimH = ({ x1, x2, y, label }: { x1: number; x2: number; y: number; label: string }) => (<g className="dim"><line className="draw" x1={x1} y1={y} x2={x2} y2={y} markerStart="url(#ARR)" markerEnd="url(#ARR)" /><T x={(x1 + x2) / 2} y={y - 5} a="middle">{label}</T></g>);
const DimV = ({ y1, y2, x, label }: { y1: number; y2: number; x: number; label: string }) => (<g className="dim"><line className="draw" x1={x} y1={y1} x2={x} y2={y2} markerStart="url(#ARR)" markerEnd="url(#ARR)" /><T x={x - 6} y={(y1 + y2) / 2} a="middle" r={-90}>{label}</T></g>);

function DuctJoint() {
  const ribs = [90, 130, 170, 210, 250, 380, 420, 460, 500, 540];
  return (<g>
    <line x1={50} y1={205} x2={590} y2={205} className="thin" strokeDasharray="14 4 2 4" />
    {[[60, 300], [340, 580]].map(([a, b]) => [140, 270].map((y) => <line key={a + "-" + y} className="draw" x1={a} y1={y} x2={b} y2={y} />))}
    {ribs.map((x) => [[134, 140], [270, 276]].map(([a, b]) => <line key={x + "-" + a} className="thin" x1={x} y1={a} x2={x} y2={b} />))}
    {[116, 264].map((y) => (<g key={y}><rect className="draw" x={300} y={y} width={12} height={30} fill="none" /><rect className="draw" x={328} y={y} width={12} height={30} fill="none" /><rect className="draw" x={312} y={y} width={16} height={30} fill="url(#HATCH)" /></g>))}
    {[131, 279].map((y) => (<g key={y}><line className="draw" x1={288} y1={y} x2={352} y2={y} strokeWidth={2.6} /><rect className="draw" x={284} y={y - 7} width={10} height={14} fill="none" /><rect className="draw" x={346} y={y - 7} width={10} height={14} fill="none" /></g>))}
    <DimV x={40} y1={140} y2={270} label="Ø D" /><DimH x1={60} x2={300} y={335} label="L" /><DimH x1={300} x2={340} y={96} label="JOINT" />
    <g className="dim"><line className="draw" x1={150} y1={110} x2={150} y2={140} /><line className="draw" x1={265} y1={100} x2={302} y2={120} /><line className="draw" x1={320} y1={345} x2={320} y2={296} /><line className="draw" x1={378} y1={100} x2={350} y2={128} /></g>
    <Bubble x={150} y={101} n="1" /><Bubble x={260} y={92} n="2" /><Bubble x={320} y={356} n="3" /><Bubble x={384} y={92} n="4" />
    <T x={60} y={372}>1 DUCT  2 FLANGE  3 GASKET  4 BOLT &amp; NUT</T>
  </g>);
}

function PlantVessel() {
  return (<g>
    <line x1={300} y1={30} x2={300} y2={375} className="thin" strokeDasharray="14 4 2 4" />
    <path className="draw" d="M220 110 Q300 60 380 110 V270 L320 350 H280 L220 270 Z" fill="none" />
    <path className="draw" d="M285 85 V42 H315 V85" fill="none" /><rect className="draw" x={279} y={36} width={42} height={6} fill="none" />
    <path className="draw" d="M380 140 H560 M380 180 H560" fill="none" /><rect className="draw" x={556} y={132} width={10} height={56} fill="none" />
    <path className="draw" d="M240 270 L236 358 M360 270 L364 358" fill="none" /><line className="draw" x1={200} y1={358} x2={400} y2={358} />
    {Array.from({ length: 14 }, (_, i) => <line key={i} className="thin" x1={206 + i * 14} y1={358} x2={198 + i * 14} y2={368} />)}
    <rect className="draw" x={236} y={168} width={52} height={64} fill="url(#HATCH)" strokeDasharray="5 3" />
    <line className="draw" x1={220} y1={252} x2={380} y2={252} /><line className="draw" x1={220} y1={256} x2={380} y2={256} />
    <path className="draw" d="M120 120 L224 122 M120 120 L128 114 M120 120 L128 126" fill="none" />
    <g className="dim"><line className="draw" x1={236} y1={200} x2={150} y2={160} /><line className="draw" x1={330} y1={254} x2={470} y2={300} /><line className="draw" x1={470} y1={160} x2={420} y2={160} /></g>
    <Bubble x={140} y={156} n="A" /><Bubble x={482} y={303} n="B" /><Bubble x={482} y={160} n="C" />
    <DimV x={150} y1={110} y2={350} label="H" /><DimH x1={220} x2={380} y={382} label="Ø D" />
    <T x={52} y={50}>A PATCH PLATE (TYPICAL)</T><T x={52} y={64}>B SEAM WELD</T><T x={52} y={78}>C INLET NOZZLE</T>
  </g>);
}

function CivilFrame() {
  const xs = [120, 320, 520];
  return (<g>
    <line className="draw" x1={60} y1={330} x2={580} y2={330} strokeWidth={2} />
    {Array.from({ length: 30 }, (_, i) => <line key={i} className="thin" x1={64 + i * 17} y1={330} x2={56 + i * 17} y2={342} />)}
    {xs.map((x, i) => (<g key={x}>
      <line x1={x} y1={82} x2={x} y2={330} className="thin" strokeDasharray="14 4 2 4" /><circle className="draw" cx={x} cy={70} r={12} fill="none" /><T x={x} y={74} a="middle" s={11}>{"ABC"[i]}</T>
      <rect className="draw" x={x - 8} y={118} width={16} height={212} fill="none" /><rect className="draw" x={x - 32} y={330} width={64} height={16} fill="none" />
    </g>))}
    {[130, 210, 290].map((y) => <rect key={y} className="draw" x={112} y={y - 12} width={416} height={12} fill="none" />)}
    <rect className="draw" x={130} y={222} width={180} height={68} fill="url(#HATCH)" />
    <DimH x1={120} x2={320} y={372} label="L1" /><DimH x1={320} x2={520} y={372} label="L2" /><DimV x={575} y1={118} y2={330} label="H" />
    {[["+0.00", 330], ["LVL 1", 290], ["LVL 2", 210], ["ROOF", 130]].map(([t, y]) => <g key={t as string}><path className="draw" d={`M62 ${y} l6 -9 l6 9 z`} fill="none" /><T x={82} y={Number(y) + 3}>{t}</T></g>)}
  </g>);
}

function WeldDetail() {
  return (<g>
    <line x1={320} y1={110} x2={320} y2={270} className="thin" strokeDasharray="14 4 2 4" />
    <path className="draw" d="M60 170 H292 L316 214 V230 H60 Z" fill="none" /><path className="draw" d="M580 170 H348 L324 214 V230 H580 Z" fill="none" />
    <path className="draw" d="M292 170 L348 170 L324 214 V230 H316 V214 Z" fill="url(#HATCH)" /><path className="draw" d="M286 170 Q320 150 354 170" fill="none" />
    <DimV x={42} y1={170} y2={230} label="t" /><DimH x1={316} x2={324} y={254} label="g" />
    <path className="thin" d="M292 170 L316 214 M348 170 L324 214" /><path className="draw" d="M300 146 A 28 28 0 0 1 340 146" fill="none" /><T x={320} y={136} a="middle">α</T>
    <g className="dim"><line className="draw" x1={380} y1={100} x2={336} y2={166} markerEnd="url(#ARR)" /><line className="draw" x1={380} y1={100} x2={540} y2={100} /><path className="draw" d="M410 100 L420 114 L430 100" fill="none" /></g>
    <g className="dim"><line className="draw" x1={140} y1={300} x2={140} y2={232} /><line className="draw" x1={320} y1={310} x2={320} y2={216} /><line className="draw" x1={480} y1={290} x2={340} y2={158} /></g>
    <Bubble x={140} y={312} n="1" /><Bubble x={320} y={322} n="2" /><Bubble x={492} y={300} n="3" />
    <T x={60} y={362}>1 ROOT FACE  2 ROOT PASS  3 FILL &amp; CAP</T>
  </g>);
}

function DuctLayout() {
  return (<g>
    <path className="draw" d="M60 190 H300 V330 H340 V190 H560 V150 H500 V70 H460 V150 H60 Z" fill="none" strokeWidth={2} />
    <line x1={60} y1={170} x2={540} y2={170} className="thin" strokeDasharray="14 4 2 4" /><line x1={320} y1={170} x2={320} y2={322} className="thin" strokeDasharray="14 4 2 4" />
    {[180, 400].map((x) => <rect key={x} className="draw" x={x} y={145} width={8} height={50} fill="none" />)}<rect className="draw" x={295} y={256} width={50} height={8} fill="none" />
    {[[110, 150], [110, 190], [250, 150], [380, 190], [530, 190], [530, 150]].map(([x, y]) => <g key={x + "-" + y}><circle className="draw" cx={x} cy={y} r={4} fill="none" /></g>)}
    <rect className="draw" x={270} y={330} width={100} height={42} fill="url(#HATCH)" /><T x={320} y={355} a="middle">UNIT</T>
    <g className="dim"><line className="draw" x1={100} y1={170} x2={160} y2={170} markerEnd="url(#ARR)" /><line className="draw" x1={320} y1={200} x2={320} y2={240} markerEnd="url(#ARR)" /><line className="draw" x1={480} y1={140} x2={480} y2={96} markerEnd="url(#ARR)" /></g>
    <DimH x1={60} x2={300} y={232} label="L1" /><DimH x1={340} x2={560} y={232} label="L2" />
    <path className="draw" d="M92 340 l12 -24 l12 24 l-12 -6 z" fill="none" /><T x={104} y={356} a="middle">N</T>
    <T x={420} y={290}>○ HANGER  ▯ FLANGED JOINT</T>
  </g>);
}

function QaFlow() {
  const steps = [["01", "MATERIAL CHECK", 50, 90], ["02", "FIT-UP CHECK", 235, 90], ["03", "WORK IN PROGRESS", 420, 90], ["04", "VISUAL & DIMENSIONAL", 420, 230], ["05", "TESTING (AS APPLICABLE)", 235, 230], ["06", "RELEASE & HANDOVER", 50, 230]] as const;
  return (<g>
    {steps.map(([n, t, x, y]) => (<g key={n}><rect className="draw" x={x} y={y} width={170} height={80} fill="none" /><T x={x + 12} y={y + 24} s={12}>{n}</T><T x={x + 12} y={y + 54} s={9}>{t}</T></g>))}
    <g className="dim"><line className="draw" x1={220} y1={130} x2={235} y2={130} markerEnd="url(#ARR)" /><line className="draw" x1={405} y1={130} x2={420} y2={130} markerEnd="url(#ARR)" /><line className="draw" x1={505} y1={170} x2={505} y2={230} markerEnd="url(#ARR)" /><line className="draw" x1={420} y1={270} x2={405} y2={270} markerEnd="url(#ARR)" /><line className="draw" x1={235} y1={270} x2={220} y2={270} markerEnd="url(#ARR)" /></g>
  </g>);
}

const BODY: Record<BlueprintKind, () => React.JSX.Element> = { "duct-joint": DuctJoint, "plant-vessel": PlantVessel, "civil-frame": CivilFrame, "weld-detail": WeldDetail, "duct-layout": DuctLayout, "qa-flow": QaFlow };

export function Blueprint({ kind, className = "" }: { kind: BlueprintKind; className?: string }) {
  const id = useId().replace(/:/g, "");
  const root = useRef<SVGSVGElement>(null);
  const Body = BODY[kind]; const m = META[kind];

  useEffect(() => {
    const svg = root.current; if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const els = Array.from(svg.querySelectorAll<SVGGeometryElement>(".draw")).filter((e) => !e.getAttribute("stroke-dasharray"));
    const texts = svg.querySelectorAll("text");
    const lens = els.map((e) => { try { return e.getTotalLength(); } catch { return 0; } });
    els.forEach((e, i) => { e.style.strokeDasharray = `${lens[i]}`; e.style.strokeDashoffset = `${lens[i]}`; });
    gsap.set(texts, { opacity: 0 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 82%", once: true } });
    tl.to(els, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut", stagger: { each: 0.03, from: "start" } })
      .to(texts, { opacity: 1, duration: 0.6, stagger: 0.02 }, "-=0.8")
      .add(() => els.forEach((e) => { e.style.strokeDasharray = ""; e.style.strokeDashoffset = ""; }));
    return () => { tl.scrollTrigger?.kill(); tl.kill(); };
  }, [kind]);

  return (
    <figure className={className}>
      <svg ref={root} viewBox="0 0 640 440" role="img" aria-label={`Engineering drawing: ${m.title}`} className="blueprint-grid h-auto w-full border rule text-white/90" fill="none" stroke="currentColor" strokeWidth={1.4}>
        <defs>
          <marker id={`${id}a`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1 L10 5 L0 9 z" fill="var(--color-accent)" stroke="none" /></marker>
          <pattern id={`${id}h`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity=".55" /></pattern>
        </defs>
        <style>{`.thin{stroke-width:.8;opacity:.55}.dim line,.dim path,.dim circle{stroke:var(--color-accent)}.dim text{fill:var(--color-accent)}`}</style>
        <MarkerScope arrow={`url(#${id}a)`} hatch={`url(#${id}h)`}><Body /></MarkerScope>
        <rect x={8} y={8} width={624} height={424} className="thin" /><rect x={20} y={20} width={600} height={400} />
        <g><rect x={400} y={382} width={220} height={38} /><line x1={400} y1={400} x2={620} y2={400} className="thin" /><line x1={520} y1={400} x2={520} y2={420} className="thin" />
          <T x={408} y={394} s={8}>{m.title}</T><T x={408} y={414} s={8}>SHEET {m.sheet}</T><T x={528} y={414} s={8}>SCALE NTS</T></g>
      </svg>
      <figcaption className="tech mt-3">Drawing {m.sheet} — {m.title.toLowerCase()}</figcaption>
    </figure>
  );
}

/** Swaps the placeholder ids (#ARR / #HATCH) inside a subtree for this instance's unique ids. */
import { Children, cloneElement, isValidElement } from "react";
function MarkerScope({ arrow, hatch, children }: { arrow: string; hatch: string; children: React.ReactNode }) {
  const fix = (n: React.ReactNode): React.ReactNode => {
    if (!isValidElement(n)) return n;
    const p = n.props as Record<string, unknown>; const np: Record<string, unknown> = {};
    for (const k of ["markerStart", "markerEnd"]) if (p[k] === "url(#ARR)") np[k] = arrow;
    if (p.fill === "url(#HATCH)") np.fill = hatch;
    if (typeof n.type === "function") { const r = (n.type as (p: unknown) => React.ReactNode)(n.props); return fix(r); }
    return cloneElement(n, np, ...Children.map(p.children as React.ReactNode, fix) ?? []);
  };
  return <>{fix(children)}</>;
}

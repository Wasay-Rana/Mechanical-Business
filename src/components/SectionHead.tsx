export function SectionHead({ index, eyebrow, title, intro }: { index?: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
      <p className="tech text-accent md:col-span-3">{index && <span className="mr-3 text-mute">/ {index}</span>}{eyebrow}</p>
      <div className="md:col-span-9">
        <h2 className="h-display text-[2.6rem] sm:text-6xl md:text-7xl">{title}</h2>
        {intro && <p className="mt-6 max-w-2xl text-lg text-mute">{intro}</p>}
      </div>
    </header>
  );
}

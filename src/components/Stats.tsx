import { Reveal } from "./Reveal";
import { projects, services } from "@/content/site";

export function Stats() {
  const items = [["Karachi", "Base of operations"], [String(services.length).padStart(2, "0"), "Service lines"], [String(projects.length).padStart(2, "0"), "Featured project sites"]];
  return (
    <section className="border-b rule">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 px-6 sm:grid-cols-3">
        {items.map(([n, l], i) => (
          <Reveal key={l} delay={i * 0.08} className="rule border-b py-10 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0">
            <p className="h-display text-6xl text-accent md:text-8xl">{n}</p><p className="tech mt-3">{l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

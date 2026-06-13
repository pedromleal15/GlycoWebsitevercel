import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function StatsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-2">
          {site.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1}>
              <div className="border-l-2 border-zinc-900 pl-6">
                <p className="text-sm uppercase tracking-widest text-zinc-500">
                  {stat.label}
                </p>
                <p className="mt-2 font-display text-6xl text-zinc-900 md:text-8xl">
                  {stat.value}
                  <span className="text-4xl md:text-5xl">{stat.suffix}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

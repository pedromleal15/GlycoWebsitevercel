import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function ComplexitySection() {
  return (
    <section className="section-padding bg-zinc-50">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl text-zinc-900 md:text-5xl">
            {site.complexity.title}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.complexity.cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1}>
              <div className="glyco-card h-full">
                <h3 className="text-lg font-semibold text-zinc-900">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {card.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

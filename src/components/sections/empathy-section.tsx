import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function EmpathySection() {
  return (
    <section className="section-padding bg-zinc-50">
      <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <h2 className="font-display text-3xl text-zinc-900 md:text-5xl">
            {site.empathy.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-zinc-600">
            {site.empathy.description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function ImproveSection() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl text-zinc-900 md:text-4xl">
            {site.improve.title}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-zinc-600">
            {site.improve.description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

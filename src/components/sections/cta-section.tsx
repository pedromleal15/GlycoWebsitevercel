import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import Link from "next/link";

export function TestimonialSection() {
  return (
    <section className="section-padding bg-zinc-50">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <blockquote className="font-display text-2xl leading-snug text-zinc-900 md:text-4xl">
            “{site.testimonial.quote}”
          </blockquote>
          <footer className="mt-8 text-sm text-zinc-600">
            <span className="font-medium text-zinc-900">
              {site.testimonial.author}
            </span>
            — {site.testimonial.role}
          </footer>
        </Reveal>
      </div>
    </section>
  );
}

export function CtaSection() {
  return (
    <section id="cta" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl text-zinc-900 md:text-5xl">
            {site.cta.title}
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="#" className="glyco-pill glyco-pill-dark px-8 py-3">
              {site.cta.primary}
            </Link>
            <Link
              href="#"
              className="glyco-pill border border-zinc-300 bg-white px-8 py-3 text-zinc-900 hover:bg-zinc-50"
            >
              {site.cta.secondary}
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-xs uppercase tracking-widest text-zinc-500">
            {site.compliance.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function VoiceSection() {
  return (
    <section id="voice" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-zinc-900 p-10 md:p-16 text-white">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl">
              {site.voice.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-zinc-400">
              {site.voice.description}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
              <div className="flex gap-1">
                {[...Array(24)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 rounded-full bg-white/60 animate-pulse"
                    style={{
                      height: `${20 + Math.sin(i * 0.8) * 16}px`,
                      animationDelay: `${i * 0.05}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function InsightsSection() {
  const [active, setActive] = useState(0);
  const step = site.insights.steps[active];

  return (
    <section id="insights" className="section-padding bg-zinc-900 text-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl md:text-5xl">
            {site.insights.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-zinc-400">
            {site.insights.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr]">
          <nav className="flex flex-col gap-1">
            {site.insights.steps.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "rounded-xl px-4 py-3 text-left text-sm transition-all duration-200",
                  i === active
                    ? "bg-white text-zinc-900"
                    : "text-zinc-400 hover:bg-white/10 hover:text-white"
                )}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="min-h-[280px] rounded-2xl border border-white/10 bg-white/5 p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.label}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.35 }}
              >
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="mt-4 text-zinc-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function AgentCanvasSection() {
  const [active, setActive] = useState(0);
  const step = site.agentCanvas.steps[active];

  return (
    <section id="agent-canvas" className="section-padding bg-white">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <h2 className="font-display text-3xl text-zinc-900 md:text-5xl">
            {site.agentCanvas.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-zinc-600">
            {site.agentCanvas.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[280px_1fr]">
          <nav className="flex flex-col gap-1">
            {site.agentCanvas.steps.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "rounded-xl px-4 py-3 text-left text-sm transition-all duration-200",
                  i === active
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:bg-zinc-100"
                )}
              >
                {s.label}
              </button>
            ))}
          </nav>

          <div className="min-h-[320px] rounded-2xl border border-zinc-200 bg-zinc-50 p-8 md:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-2xl font-semibold text-zinc-900">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-lg text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
                <div className="mt-8 h-40 rounded-xl border border-dashed border-zinc-300 bg-white flex items-center justify-center text-sm text-zinc-400">
                  Preview do canvas — {step.label}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { Play } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-end overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.75) 100%), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80')",
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-32 md:px-10 md:pb-24">
        <Reveal>
          <Link
            href={site.announcement.href}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-black">
              {site.announcement.badge}
            </span>
            {site.announcement.text}
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="font-display max-w-4xl text-4xl leading-[1.1] text-white md:text-6xl lg:text-7xl">
            {site.hero.title}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            {site.hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#cta" className="glyco-pill glyco-pill-primary">
              {site.hero.primaryCta}
            </Link>
            <Link href="#cta" className="glyco-pill glyco-pill-secondary">
              {site.hero.secondaryCta}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.32}>
          <div className="mt-16 grid gap-6 md:grid-cols-2 md:items-end">
            <p className="text-sm text-white/70 md:text-base">
              {site.hero.supporting}
            </p>
            <button
              type="button"
              className="group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/5 p-4 text-left backdrop-blur-sm transition hover:bg-white/10"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition group-hover:scale-105">
                <Play className="h-5 w-5 fill-current" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">
                  {site.hero.videoCard.title}
                </p>
                <p className="text-xs text-white/60">
                  {site.hero.videoCard.watchLabel}
                </p>
              </div>
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

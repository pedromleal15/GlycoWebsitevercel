"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { site } from "@/content/site";
import { useScrollHeader } from "@/hooks/use-scroll-header";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const scrolled = useScrollHeader();

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-zinc-200/80 bg-white/90 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <Link
          href="/"
          className={cn(
            "text-lg font-semibold tracking-tight transition-colors",
            scrolled ? "text-black" : "text-white"
          )}
        >
          {site.brand.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <button
            type="button"
            className={cn(
              "flex items-center gap-1 text-sm transition-colors",
              scrolled ? "text-zinc-700 hover:text-black" : "text-white/90 hover:text-white"
            )}
          >
            {site.nav.product}
            <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
          <button
            type="button"
            className={cn(
              "flex items-center gap-1 text-sm transition-colors",
              scrolled ? "text-zinc-700 hover:text-black" : "text-white/90 hover:text-white"
            )}
          >
            {site.nav.company}
            <ChevronDown className="h-4 w-4 opacity-60" />
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#"
            className={cn(
              "hidden text-sm sm:inline transition-colors",
              scrolled ? "text-zinc-700 hover:text-black" : "text-white/90 hover:text-white"
            )}
          >
            {site.nav.signIn}
          </Link>
          <Link
            href="#cta"
            className={cn(
              "glyco-pill text-sm",
              scrolled ? "glyco-pill-dark" : "glyco-pill-primary"
            )}
          >
            {site.nav.demo}
          </Link>
        </div>
      </div>
    </header>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { BenchmarkGallery } from "./benchmark-gallery";

export const metadata: Metadata = {
  title: "Off You Go | Glyco Design",
  description: "Explore as 23 versões do desafio Off You Go no Frontier Design Benchmark.",
};

export default async function OffYouGoPage({
  searchParams,
}: {
  searchParams: Promise<{ versao?: string | string[] }>;
}) {
  const { versao } = await searchParams;
  return (
    <>
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-10">
          <Link href="/" className="text-lg font-semibold tracking-tight">Glyco</Link>
          <Link href="/" className="text-sm text-zinc-600 hover:text-black">Voltar ao site</Link>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 pb-16 sm:px-10">
        <div className="py-10 sm:py-14">
          <p className="text-sm font-medium text-zinc-600">Glyco Design / Estudos de interface</p>
          <h1 className="font-display mt-2 text-6xl tracking-tight sm:text-8xl">Off You Go</h1>
          <p className="mt-4 max-w-xl text-zinc-700">
            Compare 22 propostas geradas por modelos e uma referência humana para
            o site de uma marca de proteção automotiva.
          </p>
        </div>
        <BenchmarkGallery initialId={typeof versao === "string" ? versao : undefined} />
      </main>
    </>
  );
}

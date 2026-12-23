"use client";

import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type UIEvent } from "react";
import entries from "./entries.json";

const source = "https://contralabs.com/frontierdesign/jobs/off-you-go";
const reference = entries[0];
const button = "glyco-pill cursor-pointer border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100";

function Preview({ entry, live }: { entry: (typeof entries)[number]; live: boolean }) {
  const [progress, setProgress] = useState(0);

  function updateProgress(event: UIEvent<HTMLDivElement>) {
    const { scrollHeight, clientHeight, scrollTop } = event.currentTarget;
    setProgress(Math.round(100 * scrollTop / Math.max(1, scrollHeight - clientHeight)));
  }

  return (
    <div className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-sm">
        <h3 className="font-semibold">{entry.name}</h3>
        <a href={entry.live} target="_blank" rel="noreferrer" className="underline underline-offset-4">
          Abrir original ↗
        </a>
      </div>
      {live ? (
        <iframe
          src={entry.live}
          title={`Site de ${entry.name}`}
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          className="h-[min(65vh,650px)] w-full rounded-xl border border-zinc-200"
        />
      ) : (
        <>
          <div
            tabIndex={0}
            role="region"
            aria-label={`Captura rolável de ${entry.name}`}
            onScroll={updateProgress}
            className="h-[min(60vh,600px)] overflow-auto rounded-xl bg-zinc-100"
          >
            <Image
              src={entry.image}
              alt={`Captura do site Off You Go por ${entry.name}`}
              width={1440}
              height={900}
              unoptimized
              className="h-auto w-full"
            />
          </div>
          <p className="mt-2 text-right text-xs tabular-nums text-zinc-600">Rolagem {progress}%</p>
        </>
      )}
    </div>
  );
}

const savedKey = "glyco-off-you-go-saved";

function subscribeToSaved(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(savedKey, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(savedKey, onChange);
  };
}

function readSaved() {
  try {
    return localStorage.getItem(savedKey) ?? "[]";
  } catch {
    return "[]";
  }
}

function parseSaved(value: string) {
  try {
    const stored: unknown = JSON.parse(value);
    if (Array.isArray(stored)) {
      return entries.filter((item) => stored.includes(item.id)).map((item) => item.id);
    }
  } catch {
    // Ignore invalid stored values.
  }
  return [];
}

export function BenchmarkGallery({ initialId }: { initialId?: string }) {
  const [selected, setSelected] = useState(() => Math.max(0, entries.findIndex((item) => item.id === initialId)));
  const [compare, setCompare] = useState(false);
  const [live, setLive] = useState(false);
  const stored = useSyncExternalStore(subscribeToSaved, readSaved, () => "[]");
  const [sessionSaved, setSessionSaved] = useState<string[] | null>(null);
  const saved = sessionSaved ?? parseSaved(stored);
  const [shareStatus, setShareStatus] = useState("");
  const viewer = useRef<HTMLElement>(null);
  const entry = entries[selected];

  function select(index: number) {
    const next = (index + entries.length) % entries.length;
    setSelected(next);
    if (next === 0) setCompare(false);
    const url = new URL(window.location.href);
    url.searchParams.set("versao", entries[next].id);
    window.history.replaceState(null, "", url);
    setShareStatus("");
  }

  function toggleCompare() {
    if (!compare && selected === 0) select(1);
    setCompare(!compare);
    setLive(false);
  }

  function toggleSaved() {
    const next = saved.includes(entry.id) ? saved.filter((id) => id !== entry.id) : [...saved, entry.id];
    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
    } catch {
      setSessionSaved(next);
    }
    window.dispatchEvent(new Event(savedKey));
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("Link copiado.");
    } catch {
      setShareStatus("Copie o endereço desta página para compartilhar.");
    }
  }

  return (
    <>
      <section ref={viewer} className="scroll-mt-4" aria-labelledby="viewer-title">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 id="viewer-title" className="text-xl font-semibold">Visualizador</h2>
          <div className="flex flex-wrap gap-2">
            <button className={button} type="button" aria-pressed={compare} onClick={toggleCompare}>Comparar</button>
            <button
              className={button}
              type="button"
              aria-pressed={live}
              onClick={() => { setLive(!live); setCompare(false); }}
            >
              Site ao vivo
            </button>
            <button className={button} type="button" aria-pressed={saved.includes(entry.id)} onClick={toggleSaved}>
              {saved.includes(entry.id) ? "Salvo" : "Salvar"}
            </button>
            <button className={button} type="button" onClick={share}>Compartilhar</button>
          </div>
        </div>
        <p className="text-sm text-zinc-600" role="status">{shareStatus}</p>
        <div className={compare ? "grid gap-4 md:grid-cols-2" : ""}>
          {compare && <Preview entry={reference} live={false} />}
          <Preview key={entry.id} entry={entry} live={live} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2" aria-label="Navegação entre versões">
          <button className={button} type="button" onClick={() => select(selected - 1)}>← Anterior</button>
          <p aria-live="polite" className="text-sm text-zinc-600">{selected + 1} / {entries.length} · {entry.name}</p>
          <button className={button} type="button" onClick={() => select(selected + 1)}>Próxima →</button>
        </div>
      </section>

      <section className="mt-12" aria-labelledby="entries-title">
        <h2 id="entries-title" className="font-display mb-5 text-4xl">Todas as versões</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {entries.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={selected === index}
                className="flex h-full w-full cursor-pointer flex-col rounded-xl border border-zinc-200 bg-white p-2 text-left hover:border-zinc-500 aria-pressed:border-zinc-900 aria-pressed:ring-1 aria-pressed:ring-zinc-900"
                onClick={() => {
                  select(index);
                  viewer.current?.scrollIntoView({ behavior: "instant" });
                }}
              >
                <Image src={item.thumbnail} width={320} height={200} alt="" unoptimized className="aspect-[8/5] w-full rounded-lg object-cover object-top" />
                <span className="mt-2 text-sm font-semibold">{item.name}</span>
                <span className="text-xs text-zinc-600">{item.organization}{saved.includes(item.id) && " · Salvo"}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="ranking-title">
        <h2 id="ranking-title" className="font-display text-4xl">Ranking do benchmark</h2>
        <p className="mb-5 mt-2 text-sm text-zinc-700">Resultados do painel da Contra em comparações às cegas.</p>
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-white">
          <table className="w-full min-w-[27rem] text-left text-sm">
            <thead className="bg-zinc-100">
              <tr><th className="p-3" scope="col">Posição</th><th className="p-3" scope="col">Versão</th><th className="p-3" scope="col">Vitórias</th><th className="p-3" scope="col">Votos</th><th className="p-3" scope="col">IC 95%</th></tr>
            </thead>
            <tbody>
              {entries.map((item, index) => (
                <tr key={item.id} className="border-t border-zinc-200">
                  <td className="p-3 tabular-nums">{index + 1}</td>
                  <th className="p-3 font-medium" scope="row">{item.name}</th>
                  <td className="p-3 tabular-nums">{item.win ?? "—"}%</td>
                  <td className="p-3 tabular-nums">{item.votes ?? "—"}</td>
                  <td className="p-3 tabular-nums">{item.low == null || item.high == null ? "—" : `${item.low}–${item.high}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6" aria-labelledby="brief-title">
        <h2 id="brief-title" className="font-display text-4xl">O desafio</h2>
        <p className="my-4 text-zinc-700">
          Atualizar a marca de coberturas automotivas e facilitar a escolha do
          produto por veículo e clima. O escopo incluía página inicial,
          páginas de produto e um guia de escolha.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm underline underline-offset-4">
          <li><a href={source}>Estudo, relatório e arquivos na Contra ↗</a></li>
          <li><a href="https://contralabs.com/frontierdesign/rubric">Rubrica ↗</a></li>
          <li><a href="https://contralabs.com/frontierdesign/methodology">Metodologia ↗</a></li>
          <li><a href="https://contralabs.com/frontierdesign/vote">Votação ↗</a></li>
        </ul>
      </section>
    </>
  );
}

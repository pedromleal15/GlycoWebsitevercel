import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold">{site.brand.name}</p>
          <p className="mt-2 text-sm text-zinc-500">{site.brand.tagline}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Produto
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            {site.footer.product.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-black">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Empresa
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            {site.footer.company.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-black">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
            Recursos
          </p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-700">
            <li>
              <Link href="/design/off-you-go" className="hover:text-black">
                Estudo Off You Go
              </Link>
            </li>
            {site.footer.resources.map((l) => (
              <li key={l.label}>
                <Link href={l.href} className="hover:text-black">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-center text-sm text-zinc-500">
        {site.footer.legal}
      </p>
    </footer>
  );
}

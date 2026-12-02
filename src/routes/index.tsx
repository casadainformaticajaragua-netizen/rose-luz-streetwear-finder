import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { ProductCard } from "@/components/ProductCard";
import { categories, filterProducts, products, sortOptions } from "@/lib/catalog";
import { useFavorites } from "@/lib/favorites";
import hero from "@/assets/editorial_sneakers.jpg.asset.json";

const searchSchema = z.object({
  q: fallback(z.string(), "").optional(),
  categoria: fallback(z.string(), "").optional(),
  ordem: fallback(z.string(), "relevancia").optional(),
  favoritos: fallback(z.boolean(), false).optional(),
});

export const Route = createFileRoute("/")({
  validateSearch: zodValidator(searchSchema),
  head: () => ({
    meta: [
      { title: "Rose Luz — Loja | Tênis Adidas, roupas e acessórios" },
      { name: "description", content: "Prévia da loja Rose Luz: tênis Adidas Campus e Adizero, roupas e acessórios com preços verificados." },
      { property: "og:title", content: "Rose Luz — Loja" },
      { property: "og:description", content: "Tênis Adidas, roupas e acessórios Rose Luz." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { favs } = useFavorites();
  let list = filterProducts(products, search);
  if (search.favoritos) list = list.filter((p) => favs.includes(p.slug));
  const set = (patch: Record<string, string | boolean | undefined>) =>
    void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const chip = (active: boolean) =>
    `h-9 shrink-0 border px-4 text-xs font-medium uppercase tracking-[0.12em] transition ${
      active ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground"
    }`;

  return (
    <>
      <section className="relative overflow-hidden">
        <img
          src={hero.url}
          alt="Tênis branco e preto com calça ampla bege em luz natural"
          fetchPriority="high"
          className="h-[340px] w-full object-cover object-[70%_center] sm:h-[420px]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background/95 via-background/60 to-transparent" />
        <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-center px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Rose Luz · Loja</p>
          <h1 className="mt-3 max-w-md text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Tênis, roupas e acessórios para o dia a dia.
          </h1>
          <a href="#catalogo" className="mt-7 inline-flex h-11 w-fit items-center bg-foreground px-7 text-xs font-semibold uppercase tracking-[0.16em] text-background transition hover:opacity-85">
            Explorar catálogo
          </a>
        </div>
      </section>

      <section id="catalogo" className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              {search.favoritos ? "Seus favoritos" : "Catálogo"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {search.favoritos
                ? "Salvos apenas neste navegador, nesta prévia."
                : `Recorte de demonstração com ${products.length} produtos da loja oficial. `}
              {!search.favoritos && (
                <a href="https://roseluz.com.br/loja/" target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  Ver catálogo completo ↗
                </a>
              )}
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Ordenar</span>
            <select
              aria-label="Ordenar"
              value={search.ordem ?? "relevancia"}
              onChange={(e) => set({ ordem: e.target.value })}
              className="h-9 border border-border bg-background px-2 text-sm"
            >
              {sortOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </label>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Categorias">
            <button className={chip(!search.categoria)} onClick={() => set({ categoria: undefined })}>Todos</button>
            {categories.map((c) => (
              <button key={c.id} className={chip(search.categoria === c.id)} aria-pressed={search.categoria === c.id} onClick={() => set({ categoria: c.id })}>
                {c.label}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search.q ?? ""}
            onChange={(e) => set({ q: e.target.value || undefined })}
            placeholder="Buscar no catálogo"
            aria-label="Buscar no catálogo"
            className="h-9 w-full border border-border bg-background px-3 text-sm md:w-64"
          />
        </div>

        <p className="mt-4 text-xs text-muted-foreground" aria-live="polite">{list.length} produto(s)</p>

        {list.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-sm text-muted-foreground">Nenhum produto encontrado.</p>
            <Link to="/" hash="catalogo" className="mt-4 inline-block text-sm underline underline-offset-4">Limpar filtros</Link>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
            {list.map((p, i) => <ProductCard key={p.slug} product={p} eager={i < 4} />)}
          </div>
        )}
      </section>
    </>
  );
}

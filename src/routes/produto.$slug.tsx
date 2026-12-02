import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Heart } from "lucide-react";
import { categories, formatBRL, getProduct, installmentValue } from "@/lib/catalog";
import { useFavorites } from "@/lib/favorites";

export const Route = createFileRoute("/produto/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.product;
    if (!p) return { meta: [{ title: "Produto não encontrado — Rose Luz" }, { name: "robots", content: "noindex" }] };
    const img = p.images[0]?.startsWith("https://") ? p.images[0] : undefined;
    return {
      meta: [
        { title: `${p.name} — Rose Luz` },
        { name: "description", content: p.description.slice(0, 155) },
        { property: "og:title", content: p.name },
        { property: "og:description", content: p.description.slice(0, 155) },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(img ? [{ property: "og:image", content: img }, { name: "twitter:image", content: img }] : []),
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Produto não encontrado</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">Voltar ao catálogo</Link>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">Não foi possível abrir este produto</h1>
      <Link to="/" className="mt-6 inline-block underline underline-offset-4">Voltar ao catálogo</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const { has, toggle } = useFavorites();
  const cat = categories.find((c) => c.id === p.category);
  const fav = has(p.slug);
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <nav aria-label="Trilha" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:underline">Loja</Link>
        <span className="mx-2">/</span>
        <Link to="/" search={{ categoria: p.category }} hash="catalogo" className="hover:underline">{cat?.label}</Link>
      </nav>
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <div className="bg-surface">
            <img key={active} src={p.images[active]} alt={p.name} className="aspect-[4/5] w-full object-contain mix-blend-multiply p-4" />
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3" role="group" aria-label="Galeria">
              {p.images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  aria-label={`Foto ${i + 1}`}
                  aria-pressed={i === active}
                  className={`bg-surface outline-offset-2 ${i === active ? "outline-2 outline-foreground" : "opacity-70 hover:opacity-100"}`}
                >
                  <img src={src} alt="" loading="lazy" className="aspect-square w-full object-contain mix-blend-multiply p-1" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          {p.brand && <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{p.brand}</p>}
          <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight">{p.name}</h1>
          <p className="mt-5 text-2xl">
            {p.regularPrice && <span className="mr-3 text-base text-muted-foreground line-through">{formatBRL(p.regularPrice)}</span>}
            <span className="font-semibold">{formatBRL(p.price)}</span>
          </p>
          <p className="text-sm text-muted-foreground">ou 3x de {formatBRL(installmentValue(p.price))} sem juros</p>
          {p.description && <p className="mt-6 text-sm leading-relaxed text-foreground/80">{p.description}</p>}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 bg-foreground text-xs font-semibold uppercase tracking-[0.16em] text-background transition hover:opacity-85"
            >
              Ver numeração e comprar na loja oficial <ArrowUpRight className="size-4" />
            </a>
            <button
              onClick={() => toggle(p.slug)}
              aria-pressed={fav}
              className="inline-flex h-12 items-center justify-center gap-2 border border-foreground text-xs font-semibold uppercase tracking-[0.16em]"
            >
              <Heart className={`size-4 ${fav ? "fill-foreground" : ""}`} />
              {fav ? "Salvo nos favoritos" : "Favoritar nesta prévia"}
            </button>
          </div>
          <ul className="mt-8 space-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
            <li>Numeração, cores e disponibilidade são confirmadas na página oficial.</li>
            <li>Troca grátis em até 7 dias · Frete grátis acima de R$ 349 · Até 3x sem juros</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

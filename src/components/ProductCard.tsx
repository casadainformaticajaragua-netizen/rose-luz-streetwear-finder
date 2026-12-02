import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { formatBRL, installmentValue, type Product } from "@/lib/catalog";
import { useFavorites } from "@/lib/favorites";

export function ProductCard({ product, eager = false }: { product: Product; eager?: boolean }) {
  const { has, toggle } = useFavorites();
  const fav = has(product.slug);
  const off = product.regularPrice
    ? Math.round((1 - product.price / product.regularPrice) * 100)
    : 0;
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-surface">
        <Link to="/produto/$slug" params={{ slug: product.slug }} aria-label={product.name}>
          <img
            src={product.images[0]}
            alt={product.name}
            loading={eager ? "eager" : "lazy"}
            className="aspect-[4/5] w-full object-contain mix-blend-multiply p-3 transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        {off > 0 && (
          <span className="absolute left-3 top-3 bg-foreground px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-background">
            −{off}%
          </span>
        )}
        <button
          type="button"
          onClick={() => toggle(product.slug)}
          aria-pressed={fav}
          aria-label={fav ? `Remover ${product.name} dos favoritos` : `Favoritar ${product.name}`}
          className="absolute right-2 top-2 grid size-9 place-items-center rounded-full bg-background/90 text-foreground transition hover:bg-background"
        >
          <Heart className={`size-4 ${fav ? "fill-foreground" : ""}`} />
        </button>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-sm font-medium leading-snug">
          <Link to="/produto/$slug" params={{ slug: product.slug }} className="hover:underline underline-offset-4">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm">
          {product.regularPrice && (
            <span className="mr-2 text-muted-foreground line-through">{formatBRL(product.regularPrice)}</span>
          )}
          <span className="font-semibold">{formatBRL(product.price)}</span>
        </p>
        <p className="text-xs text-muted-foreground">
          ou 3x de {formatBRL(installmentValue(product.price))} sem juros
        </p>
        <Link
          to="/produto/$slug"
          params={{ slug: product.slug }}
          className="mt-4 inline-flex h-10 items-center justify-center border border-foreground text-xs font-semibold uppercase tracking-[0.14em] transition hover:bg-foreground hover:text-background"
        >
          Ver opções
        </Link>
      </div>
    </article>
  );
}

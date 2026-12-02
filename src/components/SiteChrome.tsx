import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { STORE_URL } from "@/lib/catalog";
import { useFavorites } from "@/lib/favorites";

export const LOGO_URL = `${STORE_URL}/wp-content/uploads/2025/07/log2.png`;

const nav = [
  { label: "Loja", search: {} },
  { label: "Roupas", search: { categoria: "roupas" } },
  { label: "Calçados", search: { categoria: "calcados" } },
  { label: "Acessórios", search: { categoria: "acessorios" } },
] as const;

export function TopBar() {
  return (
    <div className="bg-foreground text-background">
      <ul className="mx-auto flex max-w-7xl items-center justify-center gap-x-8 overflow-x-auto px-4 py-2 text-[11px] tracking-wide whitespace-nowrap">
        <li>Troca grátis em até 7 dias</li>
        <li className="opacity-40" aria-hidden>·</li>
        <li>Frete grátis acima de R$ 349</li>
        <li className="hidden opacity-40 sm:block" aria-hidden>·</li>
        <li className="hidden sm:block">Até 3x sem juros</li>
      </ul>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const { favs } = useFavorites();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setOpen(false);
    void navigate({ to: "/", search: q.trim() ? { q: q.trim() } : {}, hash: "catalogo" });
  };
  const links = (cls: string) => (
    <>
      {nav.map((n) => (
        <Link key={n.label} to="/" search={n.search} hash="catalogo" className={cls} onClick={() => setOpen(false)}>
          {n.label}
        </Link>
      ))}
      <a href={`${STORE_URL}/categoria/outlet/`} target="_blank" rel="noreferrer" className={cls}>
        Outlet ↗
      </a>
    </>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <button className="lg:hidden" aria-label="Abrir menu" onClick={() => setOpen((v) => !v)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <Link to="/" aria-label="Rose Luz — início">
            <img src={LOGO_URL} alt="Roseluz" className="h-6 w-auto sm:h-7" width={1201} height={247} />
          </Link>
        </div>
        <nav aria-label="Principal" className="hidden justify-center gap-7 text-sm lg:flex">
          {links("hover:underline underline-offset-8")}
        </nav>
        <div className="flex items-center justify-end gap-3">
          <form onSubmit={submit} role="search" className="hidden items-center border-b border-foreground/30 md:flex">
            <Search className="size-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar produtos"
              aria-label="Buscar produtos"
              className="w-40 bg-transparent px-2 py-1 text-sm outline-hidden"
            />
          </form>
          <Link to="/" search={{ favoritos: true }} hash="catalogo" className="relative" aria-label="Favoritos salvos neste navegador">
            <Heart className="size-5" />
            {favs.length > 0 && (
              <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-foreground text-[10px] text-background">
                {favs.length}
              </span>
            )}
          </Link>
          <a href={`${STORE_URL}/carrinho/`} target="_blank" rel="noreferrer" aria-label="Sacola na loja oficial" title="Sacola na loja oficial">
            <ShoppingBag className="size-5" />
          </a>
        </div>
      </div>
      {open && (
        <div className="border-t border-border px-4 pb-6 lg:hidden">
          <form onSubmit={submit} role="search" className="mt-4 flex items-center border-b border-foreground/30">
            <Search className="size-4 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar produtos" aria-label="Buscar produtos" className="w-full bg-transparent px-2 py-2 text-sm outline-hidden" />
          </form>
          <nav aria-label="Menu móvel" className="mt-4 flex flex-col gap-4 text-base">{links("")}</nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  const official = [
    ["Loja oficial", `${STORE_URL}/loja/`],
    ["Minha conta", `${STORE_URL}/minha-conta/`],
    ["Rastrear pedido", `${STORE_URL}/rastrear-pedido/`],
    ["Troca e devolução", `${STORE_URL}/troca-devolucao/`],
    ["Termos e condições", `${STORE_URL}/termos-e-condicoes/`],
    ["Política de privacidade", `${STORE_URL}/politica-de-privacidade/`],
  ];
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <img src={LOGO_URL} alt="Roseluz" className="h-6 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Prévia de redesign com um recorte do catálogo. Compra, numeração e estoque ficam na loja oficial.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Loja oficial</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {official.map(([l, h]) => (
              <li key={h}><a href={h} target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Atendimento</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="https://api.whatsapp.com/send?phone=5547999117197" target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">WhatsApp</a></li>
            <li><a href="https://www.instagram.com/roseluzstore/" target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">Instagram @roseluzstore</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border px-4 py-5 text-center text-xs text-muted-foreground">
        Prévia de demonstração — não é a loja oficial. roseluz.com.br
      </p>
    </footer>
  );
}

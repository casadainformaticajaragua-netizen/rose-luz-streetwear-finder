import { products, type Category, type Product } from "./catalog-data";

export { products };
export type { Category, Product };

export const STORE_URL = "https://roseluz.com.br";
export const INSTALLMENTS = 3;

export const categories: { id: Category; label: string }[] = [
  { id: "calcados", label: "Calçados" },
  { id: "roupas", label: "Roupas" },
  { id: "acessorios", label: "Acessórios" },
];

export type SortKey = "relevancia" | "menor-preco" | "maior-preco" | "nome";
export const sortOptions: { id: SortKey; label: string }[] = [
  { id: "relevancia", label: "Destaques" },
  { id: "menor-preco", label: "Menor preço" },
  { id: "maior-preco", label: "Maior preço" },
  { id: "nome", label: "Nome (A–Z)" },
];

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatBRL = (v: number) => brl.format(v).replace(/\u00a0/g, " ");

/** Parcela sem juros como a loja oficial: preço / 3, arredondado ao centavo. */
export const installmentValue = (price: number) => Math.round((price / INSTALLMENTS) * 100) / 100;

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export function filterProducts(
  list: Product[],
  opts: { q?: string; categoria?: string; ordem?: string },
): Product[] {
  const q = normalize(opts.q?.trim() ?? "");
  let out = list.filter(
    (p) =>
      (!opts.categoria || p.category === opts.categoria) &&
      (!q || normalize(`${p.name} ${p.brand ?? ""}`).includes(q)),
  );
  if (opts.ordem === "menor-preco") out = [...out].sort((a, b) => a.price - b.price);
  else if (opts.ordem === "maior-preco") out = [...out].sort((a, b) => b.price - a.price);
  else if (opts.ordem === "nome") out = [...out].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  return out;
}

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

import { describe, expect, it } from "vitest";
import { filterProducts, installmentValue, products } from "@/lib/catalog";

describe("catálogo", () => {
  it("parcela em 3x sem juros igual à loja oficial", () => {
    expect(installmentValue(299.9)).toBe(99.97);
    expect(installmentValue(159.9)).toBe(53.3);
    expect(installmentValue(160)).toBe(53.33);
  });
  it("filtra por categoria", () => {
    const r = filterProducts(products, { categoria: "roupas" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => p.category === "roupas")).toBe(true);
  });
  it("busca ignora acentos e maiúsculas", () => {
    expect(filterProducts(products, { q: "perola" }).map((p) => p.slug)).toContain(
      "adidas-campus-perola-luxo-linha-importada",
    );
  });
  it("ordena por menor preço", () => {
    const r = filterProducts(products, { ordem: "menor-preco" });
    for (let i = 1; i < r.length; i++) expect(r[i]!.price).toBeGreaterThanOrEqual(r[i - 1]!.price);
  });
});

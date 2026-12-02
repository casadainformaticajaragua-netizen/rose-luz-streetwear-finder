import { useCallback, useEffect, useState } from "react";

const KEY = "roseluz-preview-favoritos";
const EVT = "roseluz-favoritos";

function read(): string[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

/** Favoritos da prévia: salvos só neste navegador (não sincroniza com a loja oficial). */
export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    setFavs(read());
    const on = () => setFavs(read());
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);
  const toggle = useCallback((slug: string) => {
    const cur = read();
    const next = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVT));
  }, []);
  return { favs, toggle, has: (s: string) => favs.includes(s) };
}

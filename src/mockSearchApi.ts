export type ProductRow = { id?: number | string; name?: string };

const CATALOG: ProductRow[] = [
  { id: 101, name: "Air Jordan 1 Retro High OG" },
  { id: 102, name: "Air Jordan 4 Military Black" },
  { id: 103, name: "Nike Dunk Low Panda" },
  { id: 104, name: "Nike Air Max 90" },
  { id: 105, name: "Nike Zoom Fly 5" },
  { id: 106, name: "Adidas Samba OG" },
  { id: 107, name: "Adidas Ultraboost 22" },
  { id: 108, name: "New Balance 990v6" },
  { id: 109, name: "Converse Chuck 70" },
  { id: 110, name: "Vans Old Skool" },
];

/**
 * 本地模拟搜索：不发起真实 HTTP，用延迟模仿网络往返。
 */
export function mockSearchProducts(query: string): Promise<ProductRow[]> {
  const q = query.trim().toLowerCase();
  return new Promise((resolve) => {
    const networkMs = 250 + Math.floor(Math.random() * 450);
    setTimeout(() => {
      if (!q) {
        resolve([]);
        return;
      }
      const matched = CATALOG.filter((p) => {
        const name = (p.name ?? "").toLowerCase();
        return name.includes(q) || String(p.id).includes(q);
      });
      resolve(matched);
    }, networkMs);
  });
}

import type { ProductPage } from "@/lib/types";
import { getAllProducts } from "./fakestore";

export interface ProductQuery {
  category?: string;
  offset: number;
  limit: number;
}

/**
 * Adapter: exposes offset pagination on top of an API that has none.
 * If the upstream API gains real pagination, only this function changes.
 */
export async function getProductsPage({ category, offset, limit }: ProductQuery): Promise<ProductPage> {
  const all = await getAllProducts();
  const matching = category ? all.filter((p) => p.category === category) : all;
  const items = matching.slice(offset, offset + limit);
  const end = offset + items.length;
  return { items, total: matching.length, nextOffset: end < matching.length ? end : null };
}

"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { pageLimit } from "@/lib/grid/columns";
import type { Product, ProductPage } from "@/lib/types";

async function fetchPage(category: string | undefined, offset: number, limit: number, signal: AbortSignal): Promise<ProductPage> {
  const params = new URLSearchParams({ offset: String(offset), limit: String(limit) });
  if (category) params.set("category", category);
  const res = await fetch(`/api/products?${params}`, { signal });
  if (!res.ok) throw new Error("Failed to load products");
  return res.json();
}

/**
 * Infinite, per-category product list, cached per category by TanStack Query.
 * The page size is in rows, so it comes from the live column count when each request starts.
 * Columns are not in the query key, so a resize does not refetch. The query waits until columns are known.
 */
export function useProducts(category: string | undefined, columns: number | null) {
  const query = useInfiniteQuery({
    queryKey: ["products", category ?? "all"],
    queryFn: ({ pageParam, signal }) => fetchPage(category, pageParam, pageLimit(pageParam, columns!), signal),
    initialPageParam: 0,
    getNextPageParam: (last) => last.nextOffset ?? undefined,
    enabled: columns !== null,
  });

  // Dedupe by id as a guard, even though offset pages do not overlap.
  const products = useMemo(() => {
    const byId = new Map<number, Product>();
    query.data?.pages.forEach((page) => page.items.forEach((p) => byId.set(p.id, p)));
    return [...byId.values()];
  }, [query.data]);

  return { ...query, products };
}

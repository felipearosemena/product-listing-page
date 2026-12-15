"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import type { Product, ProductPage } from "@/lib/types";

import { PAGE_SIZE } from "@/lib/constants";

async function fetchPage(category: string | undefined, offset: number, signal: AbortSignal): Promise<ProductPage> {
  const params = new URLSearchParams({ offset: String(offset), limit: String(PAGE_SIZE) });
  if (category) params.set("category", category);
  const res = await fetch(`/api/products?${params}`, { signal });
  if (!res.ok) throw new Error("Failed to load products");
  return res.json();
}

/** Infinite, per-category product list. Pages are cached per category by TanStack Query. */
export function useProducts(category?: string) {
  const query = useInfiniteQuery({
    queryKey: ["products", category ?? "all"],
    queryFn: ({ pageParam, signal }) => fetchPage(category, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (last) => last.nextOffset ?? undefined,
  });

  // Dedupe by id as a guard, even though offset pages do not overlap.
  const products = useMemo(() => {
    const byId = new Map<number, Product>();
    query.data?.pages.forEach((page) => page.items.forEach((p) => byId.set(p.id, p)));
    return [...byId.values()];
  }, [query.data]);

  return { ...query, products };
}

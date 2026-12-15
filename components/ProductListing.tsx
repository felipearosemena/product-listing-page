"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo } from "react";
import { gridContent } from "@/config/gridContent";
import { buildGridItems } from "@/lib/grid/buildGridItems";
import { useColumnCount } from "@/lib/hooks/useColumnCount";
import { useInView } from "@/lib/hooks/useInView";
import { useProducts } from "@/lib/hooks/useProducts";
import type { Category } from "@/lib/types";
import { resolveSpan } from "./rich/registry";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { ActionButton, Message, SkeletonGrid } from "./States";

export function ProductListing({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const raw = searchParams.get("category") ?? undefined;
  const category = raw && categories.includes(raw) ? raw : undefined;

  const setCategory = useCallback(
    (next?: string) => {
      const params = new URLSearchParams(searchParams);
      if (next) params.set("category", next);
      else params.delete("category");
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      window.scrollTo({ top: 0 });
    },
    [router, pathname, searchParams],
  );

  const columns = useColumnCount();
  const { products, data, isPending, isError, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } =
    useProducts(category);
  const total = data?.pages[0]?.total ?? 0;

  const items = useMemo(
    () => buildGridItems(products, gridContent, { columns, isComplete: !hasNextPage, resolveSpan }),
    [products, columns, hasNextPage],
  );

  const { ref: sentinelRef, inView } = useInView<HTMLDivElement>();
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage && !isFetchNextPageError) fetchNextPage();
  }, [inView, hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CategoryFilter categories={categories} value={category} onChange={setCategory} />
        {!isPending && !isError && (
          <p className="text-sm text-gray-600">
            Showing {products.length} of {total} products
          </p>
        )}
      </div>

      {isPending ? (
        <SkeletonGrid columns={columns} />
      ) : isError && !data ? (
        <Message title="Something went wrong loading products.">
          <p className="text-sm text-gray-600">{error.message}</p>
          <ActionButton onClick={() => refetch()}>Try again</ActionButton>
        </Message>
      ) : products.length === 0 ? (
        <Message title="No products match this filter.">
          {category && <ActionButton onClick={() => setCategory(undefined)}>Clear filter</ActionButton>}
        </Message>
      ) : (
        <>
          <ProductGrid items={items} columns={columns} />
          <div ref={sentinelRef} className="flex min-h-12 items-center justify-center text-sm text-gray-600">
            {isFetchingNextPage && <span className="animate-pulse">Loading more products…</span>}
            {isFetchNextPageError && (
              <span className="flex items-center gap-3">
                Could not load more products.
                <ActionButton onClick={() => fetchNextPage()}>Retry</ActionButton>
              </span>
            )}
            {!hasNextPage && <span>You have seen all {total} products.</span>}
          </div>
        </>
      )}
    </div>
  );
}

"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";
import { gridContent } from "@/config/gridContent";
import { buildGridItems } from "@/lib/grid/buildGridItems";
import { useColumnCount } from "@/lib/hooks/useColumnCount";
import { useOnEnterView } from "@/lib/hooks/useOnEnterView";
import { pageLimit } from "@/lib/grid/columns";
import { useProducts } from "@/lib/hooks/useProducts";
import type { Category } from "@/lib/types";
import { resolveSpan } from "./rich/registry";
import { CategoryFilter } from "./CategoryFilter";
import { ProductGrid } from "./ProductGrid";
import { ActionButton, Message, SkeletonGrid, SkeletonTile } from "./States";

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
    useProducts(category, columns);
  const total = data?.pages[0]?.total ?? 0;

  const items = useMemo(
    () => (columns ? buildGridItems(products, gridContent, { columns, isComplete: !hasNextPage, resolveSpan }) : []),
    [products, columns, hasNextPage],
  );

  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);
  const sentinelRef = useOnEnterView<HTMLDivElement>(loadMore);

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
        <SkeletonGrid />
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
          <ProductGrid
            items={items}
            footer={
              isFetchingNextPage &&
              columns &&
              Array.from({ length: Math.min(pageLimit(products.length, columns), total - products.length) }, (_, i) => (
                <SkeletonTile key={`skeleton-${i}`} />
              ))
            }
          />
          <div ref={sentinelRef} className="flex min-h-12 items-center justify-center text-sm text-gray-600">
            {isFetchNextPageError ? (
              <span className="flex items-center gap-3">
                Could not load more products.
                <ActionButton onClick={() => fetchNextPage()}>Retry</ActionButton>
              </span>
            ) : hasNextPage ? (
              !isFetchingNextPage && (
                // Fallback for screens tall enough that the sentinel never leaves the view.
                <button type="button" onClick={loadMore} className="text-gray-700 underline">
                  Load more products
                </button>
              )
            ) : (
              <span>You have seen all {total} products.</span>
            )}
          </div>
        </>
      )}
    </div>
  );
}

import type { Product } from "@/lib/types";
import type { ContentSlot, GridItem, Span } from "./types";

export type SpanResolver = (slot: ContentSlot) => Span;

export interface BuildOptions {
  columns: number;
  /** True when every matching product is loaded. Slots whose row never fills are then appended at the end. */
  isComplete: boolean;
  resolveSpan: SpanResolver;
}

const toColumns = (span: Span, columns: number) =>
  span === "full" ? columns : Math.min(Math.max(1, span), columns);

/**
 * Pure layout function: merges products and configured content slots into one ordered list.
 * It tracks grid cells so partial-width items keep the row maths correct.
 * The grid component renders the result and holds no insertion logic.
 */
export function buildGridItems(
  products: Product[],
  slots: ContentSlot[],
  { columns, isComplete, resolveSpan }: BuildOptions,
): GridItem[] {
  const widthOf = (slot: ContentSlot) => toColumns(slot.span ?? resolveSpan(slot), columns);
  // Same row: wider slots first, so a partial item never pushes a full-width item down and leaves a hole.
  const pending = [...slots].sort((a, b) => a.afterRow - b.afterRow || widthOf(b) - widthOf(a));
  const items: GridItem[] = [];
  let cells = 0;

  const place = (slot: ContentSlot) => {
    const width = widthOf(slot);
    const used = cells % columns;
    // An item that does not fit in the current row wraps to the next row in CSS grid.
    if (used !== 0 && used + width > columns) cells += columns - used;
    cells += width;
    const span: Span = width === columns ? "full" : width;
    items.push({ kind: "content", key: `content-${slot.id}`, slot, span });
  };

  for (const product of products) {
    // A slot goes in as soon as the rows before it are complete.
    while (pending.length && cells >= pending[0].afterRow * columns) place(pending.shift()!);
    items.push({ kind: "product", key: `product-${product.id}`, product });
    cells += 1;
  }

  // Rows complete exactly at the end of the loaded products: place those slots now.
  // When every product is loaded, slots whose row never filled go at the end.
  while (pending.length && (isComplete || cells >= pending[0].afterRow * columns)) place(pending.shift()!);
  return items;
}

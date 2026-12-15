import type { ReactNode } from "react";
import { GRID_COLUMNS_CLASS } from "@/lib/grid/columns";
import type { GridItem } from "@/lib/grid/types";
import { contentRegistry } from "./rich/registry";
import { ProductTile } from "./ProductTile";

function RichContent({ item }: { item: Extract<GridItem, { kind: "content" }> }) {
  const { component: Component } = contentRegistry[item.slot.type] as {
    component: React.ComponentType<typeof item.slot.props>;
  };
  const gridColumn = item.span === "full" ? "1 / -1" : `span ${item.span} / span ${item.span}`;
  return (
    <div style={{ gridColumn }}>
      <Component {...item.slot.props} />
    </div>
  );
}

/** Renders a pre-built item list. It does not know where content goes or which types exist. */
export function ProductGrid({ items, footer }: { items: GridItem[]; footer?: ReactNode }) {
  return (
    <div className={`grid gap-4 ${GRID_COLUMNS_CLASS}`}>
      {items.map((item) =>
        item.kind === "product" ? <ProductTile key={item.key} product={item.product} /> : <RichContent key={item.key} item={item} />,
      )}
      {footer}
    </div>
  );
}

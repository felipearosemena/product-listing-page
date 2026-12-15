import type { ReactNode } from "react";
import type { GridItem } from "@/lib/grid/types";
import { contentRegistry } from "./rich/registry";
import { ProductTile } from "./ProductTile";

function RichContent({ item }: { item: Extract<GridItem, { kind: "content" }> }) {
  const { component: Component } = contentRegistry[item.slot.type] as {
    component: React.ComponentType<typeof item.slot.props>;
  };
  return (
    <div style={{ gridColumn: `span ${item.columns} / span ${item.columns}` }}>
      <Component {...item.slot.props} />
    </div>
  );
}

/** Renders a pre-built item list. It does not know where content goes or which types exist. */
export function ProductGrid({ items, columns, footer }: { items: GridItem[]; columns: number; footer?: ReactNode }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {items.map((item) =>
        item.kind === "product" ? <ProductTile key={item.key} product={item.product} /> : <RichContent key={item.key} item={item} />,
      )}
      {footer}
    </div>
  );
}

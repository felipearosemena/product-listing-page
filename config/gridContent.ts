import type { ContentSlot } from "@/lib/grid/types";

/** Local configuration for rich content in the product grid. Change rows or types here only. */
export const gridContent: ContentSlot[] = [
  {
    id: "holiday-promo",
    type: "promoBanner",
    afterRow: 2,
    props: { title: "Holiday Sale", subtitle: "Up to 40% off selected items.", cta: "Shop the sale" },
  },
  {
    id: "free-shipping-ad",
    type: "inlineAd",
    afterRow: 4,
    props: { label: "Sponsored", text: "Free shipping on orders over $35" },
  },
];

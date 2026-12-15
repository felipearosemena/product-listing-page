import type { Product } from "@/lib/types";
import type { PromoBannerProps } from "@/components/rich/PromoBanner";
import type { InlineAdProps } from "@/components/rich/InlineAd";

/** Width of a content item: a number of columns, or the whole row. Clamped to the live column count. */
export type Span = number | "full";

/** Add a new content type here: its key and its props. The config and registry then type-check against it. */
export interface ContentPropsMap {
  promoBanner: PromoBannerProps;
  inlineAd: InlineAdProps;
}

export type ContentType = keyof ContentPropsMap;

export type ContentSlot = {
  [K in ContentType]: {
    id: string;
    type: K;
    /** Insert after this many complete grid rows. */
    afterRow: number;
    /** Optional override of the registry default span. */
    span?: Span;
    props: ContentPropsMap[K];
  };
}[ContentType];

export type GridItem =
  | { kind: "product"; key: string; product: Product }
  | { kind: "content"; key: string; slot: ContentSlot; columns: number };

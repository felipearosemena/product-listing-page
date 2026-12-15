import type { ComponentType } from "react";
import type { ContentPropsMap, ContentSlot, ContentType, Span } from "@/lib/grid/types";
import { PromoBanner } from "./PromoBanner";
import { InlineAd } from "./InlineAd";

type RegistryEntry<K extends ContentType> = {
  component: ComponentType<ContentPropsMap[K]>;
  /** Default width; a slot can override it. */
  span: Span;
};

/** To add a content type: build the component, add it to ContentPropsMap, and add one entry here. */
export const contentRegistry: { [K in ContentType]: RegistryEntry<K> } = {
  promoBanner: { component: PromoBanner, span: "full" },
  inlineAd: { component: InlineAd, span: 1 },
};

export const resolveSpan = (slot: ContentSlot): Span => contentRegistry[slot.type].span;

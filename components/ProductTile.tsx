"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";
import { Rating } from "./Rating";

const price = new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" });

export function ProductTile({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1500);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4">
      <div className="relative aspect-square">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-contain"
        />
      </div>
      <h3 className="line-clamp-2 text-sm font-medium text-gray-900" title={product.title}>
        {product.title}
      </h3>
      <Rating rate={product.rating.rate} count={product.rating.count} />
      <p className="text-lg font-bold text-gray-900">{price.format(product.price)}</p>
      <button
        type="button"
        onClick={() => setAdded(true)}
        className="mt-auto rounded bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-700"
      >
        {added ? "Added ✓" : "Add to Cart"}
      </button>
    </article>
  );
}

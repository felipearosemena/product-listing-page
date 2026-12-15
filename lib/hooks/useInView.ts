"use client";

import { useEffect, useState } from "react";

/** Callback-ref version: it re-observes when the element mounts later (for example, after a loading state). */
export function useInView<T extends Element>(rootMargin = "300px") {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, rootMargin]);

  return { ref: setNode, inView };
}

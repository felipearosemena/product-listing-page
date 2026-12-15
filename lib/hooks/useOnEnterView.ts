"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Calls `onEnter` each time the element enters the viewport. It does not call it again
 * while the element stays visible, so a short page does not chain-load more pages.
 * Uses a callback ref, so it attaches when the element mounts after a loading state.
 */
export function useOnEnterView<T extends Element>(onEnter: () => void, rootMargin = "100px") {
  const [node, setNode] = useState<T | null>(null);
  const callback = useRef(onEnter);

  useEffect(() => {
    callback.current = onEnter;
  }, [onEnter]);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) callback.current();
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node, rootMargin]);

  return setNode;
}

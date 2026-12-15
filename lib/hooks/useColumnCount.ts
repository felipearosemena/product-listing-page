"use client";

import { useSyncExternalStore } from "react";
import { COLUMN_BREAKPOINTS, DEFAULT_COLUMNS } from "@/lib/grid/columns";

const queries = COLUMN_BREAKPOINTS.map((bp) => `(min-width: ${bp.minWidth}px)`);

function subscribe(onChange: () => void) {
  const lists = queries.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

function getSnapshot() {
  let columns: number = COLUMN_BREAKPOINTS[0].columns;
  COLUMN_BREAKPOINTS.forEach((bp, i) => {
    if (window.matchMedia(queries[i]).matches) columns = bp.columns;
  });
  return columns;
}

export function useColumnCount() {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_COLUMNS);
}

/**
 * Single source of truth for the responsive layout.
 * COLUMN_BREAKPOINTS drives the JS row maths and page size.
 * GRID_COLUMNS_CLASS is the same breakpoints as CSS, so the server HTML is correct before hydration.
 * Tailwind needs literal class names, so keep the two in step here. md = 768px, lg = 1024px.
 */
export const COLUMN_BREAKPOINTS = [
  { minWidth: 0, columns: 2 },
  { minWidth: 768, columns: 3 },
  { minWidth: 1024, columns: 4 },
] as const;

export const GRID_COLUMNS_CLASS = "grid-cols-2 md:grid-cols-3 lg:grid-cols-4";

/** Classes that show an element from a breakpoint upward, indexed like COLUMN_BREAKPOINTS. */
const VISIBLE_FROM = ["flex", "hidden md:flex", "hidden lg:flex"] as const;

/** Each page loads this many full rows, whatever the column count. */
export const ROWS_PER_PAGE = 2;

export const MAX_COLUMNS = COLUMN_BREAKPOINTS[COLUMN_BREAKPOINTS.length - 1].columns;

/** Items for the next page: enough to complete the current row, plus ROWS_PER_PAGE full rows. */
export function pageLimit(offset: number, columns: number) {
  return ROWS_PER_PAGE * columns - (offset % columns);
}

/** CSS classes for skeleton tile `index`, so the first-page skeleton shows exactly one page at every breakpoint. */
export function skeletonVisibility(index: number) {
  const bp = COLUMN_BREAKPOINTS.findIndex((b) => index < ROWS_PER_PAGE * b.columns);
  return VISIBLE_FROM[bp === -1 ? VISIBLE_FROM.length - 1 : bp];
}

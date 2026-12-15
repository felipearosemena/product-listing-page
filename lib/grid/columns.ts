/** Single source of truth for responsive columns. The grid and the row maths both read it. */
export const COLUMN_BREAKPOINTS = [
  { minWidth: 0, columns: 2 },
  { minWidth: 768, columns: 3 },
  { minWidth: 1024, columns: 4 },
] as const;

export const DEFAULT_COLUMNS = COLUMN_BREAKPOINTS[COLUMN_BREAKPOINTS.length - 1].columns;

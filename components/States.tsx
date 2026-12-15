import type { ReactNode } from "react";

/** Matches the ProductTile layout, so the grid does not jump when real tiles replace it. */
export function SkeletonTile() {
  return (
    <div className="flex animate-pulse flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4" aria-hidden>
      <div className="aspect-square rounded bg-gray-200" />
      <div className="h-4 w-11/12 rounded bg-gray-200" />
      <div className="h-4 w-2/3 rounded bg-gray-200" />
      <div className="h-4 w-1/3 rounded bg-gray-200" />
      <div className="h-6 w-1/4 rounded bg-gray-200" />
      <div className="mt-auto h-9 rounded bg-gray-200" />
    </div>
  );
}

export function SkeletonGrid({ columns, count }: { columns: number; count: number }) {
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <SkeletonTile key={i} />
      ))}
    </div>
  );
}

export function Message({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-gray-200 bg-white p-10 text-center">
      <p className="text-lg font-semibold text-gray-900">{title}</p>
      {children}
    </div>
  );
}

export function ActionButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="rounded bg-gray-900 px-4 py-2 text-sm font-semibold text-white">
      {children}
    </button>
  );
}

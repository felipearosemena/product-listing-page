"use client";

import type { Category } from "@/lib/types";

interface Props {
  categories: Category[];
  value?: string;
  onChange: (category?: string) => void;
}

export function CategoryFilter({ categories, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
      {categories.map((c) => {
        const active = c === value;
        return (
          <button
            key={c}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(active ? undefined : c)}
            className={`rounded-full border px-3 py-1 text-sm capitalize ${
              active ? "border-gray-900 bg-gray-900 text-white" : "border-gray-300 bg-white text-gray-700 hover:border-gray-500"
            }`}
          >
            {c}
          </button>
        );
      })}
      {value && (
        <button type="button" onClick={() => onChange(undefined)} className="text-sm text-red-600 underline">
          Clear filter
        </button>
      )}
    </div>
  );
}

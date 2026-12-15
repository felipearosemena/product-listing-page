export interface InlineAdProps {
  label: string;
  text: string;
}

export function InlineAd({ label, text }: InlineAdProps) {
  return (
    <aside className="flex h-full flex-col justify-center gap-2 rounded-lg border-2 border-dashed border-amber-400 bg-amber-50 p-4">
      <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">{label}</span>
      <p className="text-lg font-semibold text-gray-900">{text}</p>
    </aside>
  );
}

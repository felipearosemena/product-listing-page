export interface PromoBannerProps {
  title: string;
  subtitle?: string;
  cta?: string;
}

export function PromoBanner({ title, subtitle, cta }: PromoBannerProps) {
  return (
    <section className="flex h-full flex-col items-start justify-center gap-2 rounded-lg bg-red-600 px-6 py-8 text-white">
      <h2 className="text-2xl font-bold">{title}</h2>
      {subtitle && <p className="text-white/90">{subtitle}</p>}
      {cta && <span className="mt-2 rounded bg-white px-4 py-2 text-sm font-semibold text-red-600">{cta}</span>}
    </section>
  );
}

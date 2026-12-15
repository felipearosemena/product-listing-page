import Link from "next/link";
import { useId } from "react";

export interface PromoBannerProps {
  title: string;
  subtitle?: string;
  /** The CTA navigates, so it is a link styled as a button, not a <button>. */
  cta?: { label: string; href: string };
}

export function PromoBanner({ title, subtitle, cta }: PromoBannerProps) {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className="flex h-full flex-col items-start justify-center gap-2 rounded-lg bg-red-600 px-6 py-8 text-white"
    >
      <h2 id={headingId} className="text-2xl font-bold">
        {title}
      </h2>
      {subtitle && <p className="text-white/90">{subtitle}</p>}
      {cta && (
        <Link
          href={cta.href}
          className="mt-2 inline-block rounded bg-white px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {cta.label}
        </Link>
      )}
    </section>
  );
}

export function Rating({ rate, count }: { rate: number; count: number }) {
  const pct = (Math.min(Math.max(rate, 0), 5) / 5) * 100;
  return (
    <div className="flex items-center gap-2 text-sm text-gray-600" aria-label={`Rated ${rate} out of 5 by ${count} customers`}>
      <span className="relative inline-block leading-none" aria-hidden>
        <span className="text-gray-300">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden text-amber-500" style={{ width: `${pct}%` }}>★★★★★</span>
      </span>
      <span>
        {rate.toFixed(1)} ({count})
      </span>
    </div>
  );
}

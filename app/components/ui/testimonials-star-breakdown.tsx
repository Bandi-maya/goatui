const rows = [[5, 82], [4, 12], [3, 4], [2, 1], [1, 1]];

export default function TestimonialsStarBreakdown() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="flex flex-wrap items-baseline gap-x-2"><span className="text-2xl font-semibold tabular-nums">4.8</span><span className="text-xs text-muted-foreground">from 1,240 reviews</span></p>
          <ul className="mt-3 space-y-1.5">
            {rows.map(([s, pct]) => (
              <li key={s} className="flex items-center gap-2 text-xs">
                <span className="w-12 shrink-0 whitespace-nowrap tabular-nums text-muted-foreground">{s} star</span>
                <span className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-secondary"><span className="block h-full rounded-full bg-primary" style={{ width: `${pct}%` }} /></span>
                <span className="w-8 shrink-0 text-right tabular-nums">{pct}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

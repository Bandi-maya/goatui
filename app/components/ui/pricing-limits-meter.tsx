const rows = [
  { label: "Projects", used: 7, max: 10 },
  { label: "Storage in GB", used: 42, max: 50 },
  { label: "Team seats", used: 3, max: 5 },
];

export default function PricingLimitsMeter() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Plan usage</p>
          <ul className="mt-3 space-y-3">
            {rows.map((r) => (
              <li key={r.label}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                  <span className="text-muted-foreground break-words">{r.label}</span>
                  <span className="ml-auto tabular-nums">{r.used} of {r.max}</span>
                </div>
                <div role="progressbar" aria-label={r.label} aria-valuenow={r.used} aria-valuemin={0} aria-valuemax={r.max} className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: `${(r.used / r.max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

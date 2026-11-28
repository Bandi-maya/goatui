const rows = [["Load time", "4.2s", "1.1s"], ["Bounce rate", "58%", "31%"]];

export default function TestimonialsBeforeAfterStat() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {rows.map(([l, b, a]) => (
            <li key={l} className="px-3 py-2">
              <p className="text-xs text-muted-foreground break-words">{l}</p>
              <p className="flex flex-wrap items-baseline gap-x-2 text-sm tabular-nums">
                <span className="whitespace-nowrap text-muted-foreground">{b}</span>
                <span aria-hidden="true">to</span>
                <span className="whitespace-nowrap text-lg font-semibold">{a}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

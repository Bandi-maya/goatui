export default function TestimonialsHighlightStat() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-2 @xl:grid-cols-3">
          {[["92%", "would recommend"], ["4 hrs", "saved each week"], ["2x", "faster launches"]].map(([n, l]) => (
            <li key={l} className="rounded-md border border-border bg-card p-3">
              <p className="whitespace-nowrap text-2xl font-semibold tabular-nums">{n}</p>
              <p className="text-xs text-muted-foreground break-words">{l}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

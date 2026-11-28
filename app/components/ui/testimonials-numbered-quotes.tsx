const items = [
  "Setup took ten minutes.",
  "Every component respects our theme.",
  "Support answered the same day.",
];

export default function TestimonialsNumberedQuotes() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ol className="divide-y divide-border rounded-md border border-border bg-card">
          {items.map((q, i) => (
            <li key={q} className="flex items-start gap-3 px-3 py-3 @xl:px-4">
              <span className="w-5 shrink-0 text-xs tabular-nums text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <p className="min-w-0 text-sm break-words">&ldquo;{q}&rdquo;</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

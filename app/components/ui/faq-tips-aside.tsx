const items = [
  ["How do I speed up my site?", "Load only the components you use."],
  ["How do I keep styles consistent?", "Read every colour from theme variables."],
];

export default function FaqTipsAside() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 px-3 py-6 @xl:px-6 @xl:py-10 @3xl:grid-cols-[1fr_14rem]">
        <dl className="min-w-0 space-y-4">
          {items.map(([q, a]) => (
            <div key={q}>
              <dt className="text-sm font-medium break-words">{q}</dt>
              <dd className="mt-1 text-sm text-muted-foreground break-words">{a}</dd>
            </div>
          ))}
        </dl>
        <aside className="h-fit rounded-md border border-border bg-card p-3">
          <p className="text-xs font-medium">Tip</p>
          <p className="mt-1 text-xs text-muted-foreground break-words">Search the gallery before asking. Most answers are one click away.</p>
        </aside>
      </div>
    </section>
  );
}

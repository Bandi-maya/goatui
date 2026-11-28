"use client";

const TOPICS = [
  ["Refunds", 92],
  ["Invoices", 71],
  ["Teams", 48],
  ["Export", 30],
] as const;

export default function FaqPopularTopics() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-sm font-medium">Most read</p>
        <ol className="mt-2 divide-y divide-border rounded-md border border-border bg-card">
          {TOPICS.map(([t, v], i) => (
            <li key={t} className="px-4 py-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                <span><span className="mr-2 text-muted-foreground tabular-nums">{i + 1}</span>{t}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{v} reads</span>
              </div>
              <div className="mt-1.5 h-1 rounded-full bg-muted" aria-hidden>
                <div className="h-full rounded-full bg-primary" style={{ width: `${v}%` }} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

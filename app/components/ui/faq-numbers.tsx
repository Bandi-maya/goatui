"use client";

const FACTS = [["130+", "components in the registry"], ["0", "packages to install"], ["2", "code formats, TSX and JSX"]];

export default function FaqNumbers() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-xl font-semibold tracking-tight @xl:text-2xl">The short version</h2>
        <dl className="mt-3 divide-y divide-border border-y border-border">
          {FACTS.map(([n, l]) => (
            <div key={l} className="flex flex-col gap-0.5 py-3 @xl:flex-row @xl:items-baseline @xl:gap-4">
              <dt className="shrink-0 text-2xl @xl:w-20 font-semibold tabular-nums tracking-tight">{n}</dt>
              <dd className="min-w-0 break-words text-sm text-muted-foreground">{l}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

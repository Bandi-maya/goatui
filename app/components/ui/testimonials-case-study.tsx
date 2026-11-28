const results = [["2x", "faster releases"], ["-40%", "UI bugs"], ["1 day", "to onboard"]];

export default function TestimonialsCaseStudy() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-xs font-medium text-muted-foreground">Case study, Harbor</p>
          <p className="mt-1 text-sm break-words @xl:text-base">&ldquo;The team stopped debating buttons and shipped features.&rdquo;</p>
          <dl className="mt-3 grid grid-cols-1 gap-2 border-t border-border pt-3 @xl:grid-cols-3">
            {results.map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-2 @xl:block">
                <dt className="shrink-0 whitespace-nowrap text-lg font-semibold tabular-nums">{n}</dt>
                <dd className="text-xs text-muted-foreground break-words">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

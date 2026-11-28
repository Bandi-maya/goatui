const rows = [["Free?", "Yes"], ["Open source?", "Yes"], ["Needs signup?", "No"], ["Dark mode?", "Yes"]];

export default function FaqShortAnswers() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <dl className="divide-y divide-border rounded-md border border-border bg-card">
          {rows.map(([q, a]) => (
            <div key={q} className="flex flex-wrap items-baseline justify-between gap-x-3 px-3 py-2 text-sm">
              <dt className="break-words">{q}</dt>
              <dd className="whitespace-nowrap font-medium">{a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

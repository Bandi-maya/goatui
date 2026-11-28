const qs = [["Can I try it first?", "Yes, 14 days free."], ["Do you store my data?", "Only what you save."], ["Who do I contact?", "Our support team."]];

export default function FaqNumberedCompact() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ol className="space-y-3">
          {qs.map(([q, a], i) => (
            <li key={q} className="flex gap-2">
              <span className="whitespace-nowrap text-xs text-muted-foreground tabular-nums">{i + 1}.</span>
              <div className="min-w-0">
                <p className="text-sm font-medium break-words">{q}</p>
                <p className="text-xs text-muted-foreground break-words">{a}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

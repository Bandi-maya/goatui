const cols = [["Before you buy", ["Is there a trial?", "Do you offer discounts?"]], ["After you buy", ["How do I get support?", "Can I cancel?"]]] as const;

export default function FaqTwoLists() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-4 @xl:grid-cols-2">
          {cols.map(([h, qs]) => (
            <div key={h}>
              <h3 className="text-sm font-medium break-words">{h}</h3>
              <ul className="mt-2 space-y-1.5">
                {qs.map((q) => <li key={q} className="rounded-md border border-border bg-card px-3 py-2 text-xs break-words">{q}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

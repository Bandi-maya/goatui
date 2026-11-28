const items = [["How are invoices issued?", "Monthly, on the first.", "Updated Oct 2026"], ["Which cards work?", "Visa, Mastercard, Amex.", "Updated Sep 2026"]];

export default function FaqAnswerTimestamp() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map(([q, a, d]) => (
            <li key={q} className="rounded-md border border-border bg-card p-3">
              <h3 className="text-sm font-medium break-words">{q}</h3>
              <p className="mt-1 text-sm text-muted-foreground break-words">{a}</p>
              <p className="mt-1 whitespace-nowrap text-xs text-muted-foreground">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

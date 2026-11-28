const items = [["Can I switch plans?", "Yes, at any time from Billing."], ["Is there a free tier?", "Yes, with up to 3 projects."], ["Do you offer support?", "Email support on every plan."]];

export default function FaqStackedCards() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-2 @xl:grid-cols-3">
          {items.map(([q, a]) => (
            <li key={q} className="rounded-md border border-border bg-card p-3">
              <h3 className="text-sm font-medium break-words">{q}</h3>
              <p className="mt-1 text-xs text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

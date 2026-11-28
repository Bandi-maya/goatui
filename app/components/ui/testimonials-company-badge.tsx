const items = [["Northwind", "Cut our launch time in half."], ["Contoso", "Our team edits pages alone now."]];

export default function TestimonialsCompanyBadge() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-2 @xl:grid-cols-2">
          {items.map(([c, q]) => (
            <figure key={c} className="rounded-md border border-border bg-card p-3">
              <figcaption className="text-xs font-semibold uppercase tracking-wide text-muted-foreground break-words">{c}</figcaption>
              <blockquote className="mt-1 text-sm break-words">{q}</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

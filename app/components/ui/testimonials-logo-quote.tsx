const items = [["ACME", "Cut review cycles by half."], ["GLOBEX", "Our designers love it."]];

export default function TestimonialsLogoQuote() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-2 @xl:grid-cols-2">
          {items.map(([c, q]) => (
            <figure key={c} className="rounded-md border border-border bg-card p-3">
              <p className="whitespace-nowrap text-sm font-bold tracking-widest">{c}</p>
              <blockquote className="mt-1 text-sm break-words">{q}</blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

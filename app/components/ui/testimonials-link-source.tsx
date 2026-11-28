const items = [["Great docs and clean defaults.", "Read on Product Hunt"], ["The best starting point we found.", "Read on GitHub"]];

export default function TestimonialsLinkSource() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map(([q, s]) => (
            <li key={q} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{q}</p>
              <a href="#" onClick={(e) => e.preventDefault()} className="mt-1 inline-block min-h-6 text-xs text-muted-foreground underline underline-offset-2 transition-colors duration-150 hover:text-foreground">{s}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

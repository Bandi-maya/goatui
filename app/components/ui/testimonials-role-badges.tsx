const items = [["Designer", "Spacing and type just work."], ["Developer", "Readable code, no lock-in."], ["Founder", "Saved us a sprint."]];

export default function TestimonialsRoleBadges() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-2 @xl:grid-cols-3">
          {items.map(([r, q]) => (
            <li key={r} className="rounded-md border border-border bg-card p-3">
              <span className="inline-block whitespace-nowrap rounded-lg bg-secondary px-2 py-0.5 text-xs font-medium">{r}</span>
              <p className="mt-2 text-sm break-words">{q}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

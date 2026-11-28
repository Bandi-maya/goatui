const q = [["Clear and quick to use.", "Eli, Designer"], ["Saved our team a week.", "Mia, PM"]];

export default function TestimonialsTwoUp() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid gap-2 @xl:grid-cols-2">
          {q.map(([t, a]) => (
            <figure key={t} className="rounded-md border border-border bg-card p-3">
              <blockquote className="text-sm break-words">{t}</blockquote>
              <figcaption className="mt-1 text-xs text-muted-foreground break-words">{a}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

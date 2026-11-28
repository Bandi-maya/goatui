const q = [["Fast.", "Ira"], ["Clean.", "Tom"], ["Reliable.", "Uma"]];

export default function TestimonialsThreeUpCards() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-2 @xl:grid-cols-3">
          {q.map(([t, a]) => (
            <li key={a} className="rounded-md border border-border bg-card p-3">
              <p className="text-base font-medium break-words">{t}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{a}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

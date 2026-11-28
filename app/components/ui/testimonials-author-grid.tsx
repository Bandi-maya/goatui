const items = [
  ["Mira", "Design lead", "Clean and calm."],
  ["Jun", "Engineer", "Zero config."],
  ["Sol", "Founder", "Saved weeks."],
  ["Ines", "Consultant", "Clients love it."],
];

export default function TestimonialsAuthorGrid() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-3xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @3xl:grid-cols-4">
          {items.map(([n, r, q]) => (
            <li key={n} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-2 text-xs font-medium">{n}</p>
              <p className="text-xs text-muted-foreground break-words">{r}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

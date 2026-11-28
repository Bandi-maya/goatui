const items = [
  { n: "Anika Rao", r: "Designer", q: "Everything lines up on the first try." },
  { n: "Ben Cole", r: "Developer", q: "I stopped writing boilerplate." },
  { n: "Chen Wei", r: "Founder", q: "Our launch page took an afternoon." },
];

export default function TestimonialsInitials() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid grid-cols-1 gap-3 @3xl:grid-cols-3">
          {items.map((i) => (
            <li key={i.n} className="flex items-start gap-3 rounded-md border border-border bg-card p-3 @3xl:flex-col">
              <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-semibold">{i.n.split(" ").map((w) => w[0]).join("")}</span>
              <div className="min-w-0">
                <p className="text-sm break-words">{i.q}</p>
                <p className="mt-1 text-xs text-muted-foreground break-words">{i.n}, {i.r}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

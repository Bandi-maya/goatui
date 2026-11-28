const items = [["Ana Ruiz", "Designer", "Beautiful defaults."], ["Ken Ito", "Founder", "Shipped in a day."], ["Lee Park", "Engineer", "Readable code."]];

export default function TestimonialsNameList() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {items.map(([n, r, q]) => (
            <li key={n} className="p-3">
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{n}, {r}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

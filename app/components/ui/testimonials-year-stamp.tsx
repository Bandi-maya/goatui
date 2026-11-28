const items = [["Great from day one.", "Ari", "2024"], ["Still our favourite.", "Bea", "2025"]];

export default function TestimonialsYearStamp() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2">
          {items.map(([q, a, y]) => (
            <li key={a} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 flex flex-wrap justify-between gap-x-2 text-xs text-muted-foreground">
                <span className="break-words">{a}</span>
                <span className="whitespace-nowrap tabular-nums">Joined {y}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

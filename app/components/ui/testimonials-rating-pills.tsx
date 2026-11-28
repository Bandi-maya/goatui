const items = [["Ease of use", "4.9"], ["Support", "4.8"], ["Value", "4.7"]];

export default function TestimonialsRatingPills() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="flex flex-wrap gap-2">
          {items.map(([l, r]) => (
            <li key={l} className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-card px-3 py-1.5 text-sm">
              <span className="text-muted-foreground">{l}</span>
              <span className="font-medium tabular-nums">{r}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

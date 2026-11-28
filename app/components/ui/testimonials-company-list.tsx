const items = [
  { co: "Northwind", q: "Cut our design review time." },
  { co: "Lumen", q: "Our team adopted it in a day." },
  { co: "Harbor", q: "Consistent on every device." },
];

export default function TestimonialsCompanyList() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <dl className="divide-y divide-border rounded-md border border-border bg-card">
          {items.map((i) => (
            <div key={i.co} className="flex flex-col gap-0.5 px-3 py-3 @xl:flex-row @xl:gap-6 @xl:px-4">
              <dt className="text-sm font-semibold @xl:w-28 @xl:shrink-0">{i.co}</dt>
              <dd className="min-w-0 text-sm text-muted-foreground break-words">&ldquo;{i.q}&rdquo;</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

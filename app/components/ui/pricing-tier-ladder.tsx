const tiers = [
  { range: "1 to 1,000", price: "$0.010" },
  { range: "1,001 to 10,000", price: "$0.008" },
  { range: "10,001 and up", price: "$0.005" },
];

export default function PricingTierLadder() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-base font-semibold">Price per message</h2>
        <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {tiers.map((t) => (
            <li key={t.range} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 px-3 py-3 @xl:px-4">
              <span className="text-sm text-muted-foreground">{t.range}</span>
              <span className="ml-auto text-sm font-semibold tabular-nums">{t.price}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const tiers = [["First 1,000", "Free"], ["Next 9,000", "$0.01 each"], ["After 10,000", "$0.005 each"]];

export default function PricingUsageTiers() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          {tiers.map(([r, p]) => (
            <li key={r} className="flex flex-wrap items-baseline justify-between gap-x-3 px-3 py-2 text-sm">
              <span className="whitespace-nowrap">{r}</span>
              <span className="whitespace-nowrap font-medium tabular-nums">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

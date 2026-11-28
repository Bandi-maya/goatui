const plans = [["Basic", "$8", false], ["Plus", "$18", true], ["Max", "$36", false]] as const;

export default function PricingPopularBadge() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="grid gap-2 @xl:grid-cols-3">
          {plans.map(([n, p, pop]) => (
            <li key={n} className={`rounded-md border p-3 ${pop ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <p className="text-sm font-medium">{n}</p>
                {pop && <span className="whitespace-nowrap rounded-lg bg-primary px-2 py-0.5 text-xs text-primary-foreground">Popular</span>}
              </div>
              <p className="mt-1 whitespace-nowrap text-xl font-semibold tabular-nums">{p}<span className="text-xs font-normal text-muted-foreground"> per month</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

const ROWS: [string, string, string][] = [["Projects", "3", "Unlimited"], ["Members", "1", "10"], ["History", "7 days", "1 year"]];

export default function PricingDuo() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="grid grid-cols-1 gap-3 @xl:grid-cols-2 @xl:gap-4">
          {[["Free", "$0", 1], ["Pro", "$18", 2]].map(([n, p, c]) => (
            <article key={n as string} className={`min-w-0 rounded-md border p-4 @xl:p-5 ${n === "Pro" ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <h3 className="text-sm font-medium">{n}</h3>
              <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">{p}<span className="text-sm font-normal text-muted-foreground">/mo</span></p>
              <dl className="mt-3 space-y-1.5 text-sm">
                {ROWS.map((r) => (
                  <div key={r[0]} className="flex flex-wrap justify-between gap-x-3"><dt className="text-muted-foreground">{r[0]}</dt><dd className="tabular-nums">{r[c as number]}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

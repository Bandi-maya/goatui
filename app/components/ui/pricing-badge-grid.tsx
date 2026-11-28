"use client";

const PLANS = [
  ["Solo", "$9", "1 seat"],
  ["Duo", "$15", "2 seats"],
  ["Crew", "$39", "10 seats"],
  ["Studio", "$79", "30 seats"],
];

export default function PricingBadgeGrid() {
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Simple tiers</h2>
        <ul className="mt-4 grid grid-cols-1 gap-2 @sm:grid-cols-2 @3xl:grid-cols-4 @xl:mt-6 @xl:gap-3">
          {PLANS.map(([n, p, s]) => (
            <li key={n} className="rounded-md border border-border bg-card p-4 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0" style={{ transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
              <p className="text-sm text-muted-foreground">{n}</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">{p}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
              <p className="mt-2 text-xs text-muted-foreground">{s}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

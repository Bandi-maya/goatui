"use client";

import * as React from "react";

const plans = [["Free", [30, 10, 5]], ["Pro", [100, 100, 60]]] as const;
const labels = ["Projects", "Seats", "Storage"];

export default function PricingPlanLimitBars() {
  const [p, setP] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Plan" className="flex flex-wrap gap-2">
            {plans.map(([n], i) => (
              <button key={n} type="button" role="radio" aria-checked={p === i} onClick={() => setP(i)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${p === i ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
            ))}
          </div>
          <ul className="mt-3 space-y-2">
            {labels.map((l, i) => (
              <li key={l}>
                <p className="text-xs">{l}</p>
                <div className="mt-1 h-1.5 rounded-sm bg-muted"><div className="h-full rounded-sm bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: `${plans[p][1][i]}%` }} /></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

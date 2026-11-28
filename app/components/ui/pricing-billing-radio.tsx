"use client";

import * as React from "react";

const opts = [["Monthly", 15, "per month"], ["Yearly", 150, "per year, 2 months free"]] as const;

export default function PricingBillingRadio() {
  const [i, setI] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="radiogroup" aria-label="Billing" className="grid gap-2 @xl:grid-cols-2">
          {opts.map(([n, p, d], k) => (
            <button key={n} type="button" role="radio" aria-checked={i === k} onClick={() => setI(k)} className={`rounded-md border p-3 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${i === k ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <span className="block text-sm font-medium">{n}</span>
              <span className="block whitespace-nowrap text-lg font-semibold tabular-nums">${p}</span>
              <span className="block text-xs text-muted-foreground break-words">{d}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

const plans = [["Starter", 9, "1 project"], ["Team", 29, "10 projects"], ["Scale", 79, "Unlimited projects"]];

export default function PricingPlanRadioCards() {
  const [sel, setSel] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="radiogroup" aria-label="Plan" className="grid gap-2 @xl:grid-cols-3">
          {plans.map(([n, p, d], i) => (
            <button key={n as string} type="button" role="radio" aria-checked={sel === i} onClick={() => setSel(i)} className={`rounded-md border p-3 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] ${sel === i ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <span className="block text-sm font-medium break-words">{n}</span>
              <span className="block whitespace-nowrap text-lg font-semibold tabular-nums">${p}<span className="text-xs font-normal text-muted-foreground"> per month</span></span>
              <span className="block text-xs text-muted-foreground break-words">{d}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

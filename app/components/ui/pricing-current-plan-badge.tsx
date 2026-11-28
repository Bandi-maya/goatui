"use client";

import { useState } from "react";

const PLANS = [["Free", 0], ["Pro", 19], ["Team", 49]] as const;
const CURRENT = 1;

export default function PricingCurrentPlanBadge() {
  const [sel, setSel] = useState(CURRENT);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <ul className="space-y-2" role="radiogroup" aria-label="Plan">
          {PLANS.map(([n, p], i) => (
            <li key={n}>
              <button type="button" role="radio" aria-checked={sel === i} onClick={() => setSel(i)} className={`w-full rounded-md border p-3 text-left transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${sel === i ? "border-primary bg-card" : "border-border bg-card"}`}>
                <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <span className="text-sm font-medium">{n}</span>
                  {i === CURRENT && <span className="whitespace-nowrap rounded-sm bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">Current plan</span>}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground tabular-nums">${p} per month</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground break-words" aria-live="polite">{sel === CURRENT ? "You are on this plan." : sel > CURRENT ? `Upgrade to ${PLANS[sel][0]}.` : `Downgrade to ${PLANS[sel][0]}.`}</p>
        <button type="button" disabled={sel === CURRENT} className="mt-2 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{sel > CURRENT ? "Upgrade" : "Downgrade"}</button>
      </div>
    </section>
  );
}

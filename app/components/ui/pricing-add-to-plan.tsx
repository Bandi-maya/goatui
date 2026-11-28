"use client";

import * as React from "react";

const extras = [["Priority support", 10], ["Custom domain", 5], ["Extra storage", 8]] as const;

export default function PricingAddToPlan() {
  const [on, setOn] = React.useState<boolean[]>([false, true, false]);
  const total = 20 + extras.reduce((s, [, p], i) => s + (on[i] ? p : 0), 0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Pro, $20 per month</p>
          <ul className="mt-1">
            {extras.map(([n, p], i) => (
              <li key={n}>
                <label className="flex min-h-9 items-center gap-2 text-sm">
                  <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((v, k) => (k === i ? !v : v)))} className="size-4 shrink-0 accent-primary" />
                  <span className="break-words">{n} <span className="whitespace-nowrap text-xs text-muted-foreground">+${p}</span></span>
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm">Total <span className="whitespace-nowrap font-semibold tabular-nums">${total}</span> per month</p>
        </div>
      </div>
    </section>
  );
}

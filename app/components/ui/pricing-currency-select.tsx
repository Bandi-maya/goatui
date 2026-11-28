"use client";

import * as React from "react";

const rates: Record<string, { sym: string; mul: number }> = { USD: { sym: "$", mul: 1 }, EUR: { sym: "€", mul: 0.92 }, INR: { sym: "₹", mul: 83 } };

export default function PricingCurrencySelect() {
  const [cur, setCur] = React.useState("USD");
  const r = rates[cur];
  const fmt = (n: number) => `${r.sym}${Math.round(n * r.mul).toLocaleString("en-US")}`;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-lg px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold">Pricing</h2>
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            Currency
            <select value={cur} onChange={(e) => setCur(e.target.value)} className="min-h-9 rounded-lg border border-border bg-card px-2 text-sm text-foreground">
              {Object.keys(rates).map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <ul className="mt-4 divide-y divide-border rounded-md border border-border bg-card">
          {[["Starter", 12], ["Pro", 36], ["Scale", 99]].map(([n, p]) => (
            <li key={n} className="flex items-baseline justify-between gap-2 p-3 @xl:p-4">
              <span className="text-sm font-medium">{n}</span>
              <span className="text-base font-semibold tabular-nums">{fmt(p as number)}<span className="text-xs font-normal text-muted-foreground">/mo</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

export default function PricingPrepayMonths() {
  const [m, setM] = React.useState(6);
  const pct = m >= 12 ? 20 : m >= 6 ? 10 : m >= 3 ? 5 : 0;
  const total = 29 * m * (1 - pct / 100);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="ppm" className="block text-sm font-medium break-words">Prepay months</label>
          <input id="ppm" type="range" min={1} max={12} value={m} onChange={(e) => setM(Number(e.target.value))} className="mt-2 block w-full accent-primary" />
          <p className="mt-1 text-xs text-muted-foreground whitespace-nowrap tabular-nums">{m} {m === 1 ? "month" : "months"}</p>
          <p className="mt-2 text-2xl font-semibold whitespace-nowrap tabular-nums">${total.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground break-words">{pct ? `${pct}% off applied.` : "No discount yet."}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

export default function PricingTaxNote() {
  const [tax, setTax] = React.useState(false);
  const base = 40;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label className="flex min-h-9 items-center gap-2 text-sm">
            <input type="checkbox" checked={tax} onChange={(e) => setTax(e.target.checked)} className="size-4 shrink-0 accent-primary" />
            <span className="break-words">Show price with tax</span>
          </label>
          <p className="mt-2 whitespace-nowrap text-2xl font-semibold tabular-nums">${tax ? (base * 1.18).toFixed(2) : base.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground break-words">{tax ? "Includes 18% tax." : "Tax added at checkout."}</p>
        </div>
      </div>
    </section>
  );
}

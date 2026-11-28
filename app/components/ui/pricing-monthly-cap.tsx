"use client";

import * as React from "react";

export default function PricingMonthlyCap() {
  const [cap, setCap] = React.useState(50);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="cap-r" className="text-sm font-medium">Monthly spend cap: <span className="whitespace-nowrap tabular-nums">${cap}</span></label>
          <input id="cap-r" type="range" min={10} max={200} step={10} value={cap} onChange={(e) => setCap(Number(e.target.value))} className="mt-2 block w-full accent-primary" />
          <p className="mt-2 text-xs text-muted-foreground break-words">We pause usage and email you when you reach ${cap}.</p>
        </div>
      </div>
    </section>
  );
}

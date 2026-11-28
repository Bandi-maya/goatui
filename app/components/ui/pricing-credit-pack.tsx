"use client";

import * as React from "react";

export default function PricingCreditPack() {
  const [c, setC] = React.useState(500);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="credit-pack" className="text-sm font-medium">Credits: <span className="tabular-nums">{c}</span></label>
          <input id="credit-pack" type="range" min={100} max={2000} step={100} value={c} onChange={(e) => setC(Number(e.target.value))} className="mt-2 block w-full accent-primary" />
          <p className="mt-3 text-sm break-words">Price <span className="whitespace-nowrap font-medium tabular-nums">${(c * 0.02).toFixed(0)}</span>, $0.02 per credit.</p>
        </div>
      </div>
    </section>
  );
}

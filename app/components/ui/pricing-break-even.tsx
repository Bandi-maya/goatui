"use client";

import * as React from "react";

const monthly = 12;
const once = 120;

export default function PricingBreakEven() {
  const [months, setMonths] = React.useState(6);
  const sub = months * monthly;
  const cheaper = sub > once ? "One-time" : "Monthly";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="be-months" className="block text-xs text-muted-foreground">Months you will use it</label>
          <input id="be-months" type="range" min={1} max={24} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="mt-1 w-full accent-primary" />
          <p className="mt-1 text-xs text-muted-foreground break-words">{months} months</p>
          <dl className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <div><dt className="text-xs text-muted-foreground">Monthly</dt><dd className="font-semibold whitespace-nowrap">${sub}</dd></div>
            <div><dt className="text-xs text-muted-foreground">One-time</dt><dd className="font-semibold whitespace-nowrap">${once}</dd></div>
          </dl>
          <p role="status" className="mt-2 text-xs break-words">{cheaper} is cheaper. Break-even at month {once / monthly}.</p>
        </div>
      </div>
    </section>
  );
}

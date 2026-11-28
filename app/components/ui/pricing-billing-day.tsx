"use client";

import * as React from "react";

const days = [1, 15, 28];

export default function PricingBillingDay() {
  const [d, setD] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Bill me on day</p>
          <div role="radiogroup" aria-label="Billing day" className="mt-2 flex flex-wrap gap-2">
            {days.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={d === x} onClick={() => setD(x)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${d === x ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{x}</button>
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Next charge on day {d} of each month.</p>
        </div>
      </div>
    </section>
  );
}

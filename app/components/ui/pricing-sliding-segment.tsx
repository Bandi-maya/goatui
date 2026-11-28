"use client";

import * as React from "react";

const opts = [
  ["monthly", "Monthly", "$19"],
  ["yearly", "Yearly", "$15"],
];

export default function PricingSlidingSegment() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Billing" className="relative grid grid-cols-2 rounded-lg bg-muted p-0.5">
            <span aria-hidden className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-md bg-background shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `translateX(${i * 100}%)` }} />
            {opts.map((o, k) => (
              <button key={o[0]} type="button" role="radio" aria-checked={i === k} onClick={() => setI(k)} className="relative min-h-8 whitespace-nowrap px-1 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{o[1]}</button>
            ))}
          </div>
          <p role="status" className="mt-3 text-2xl font-semibold whitespace-nowrap">{opts[i][2]}</p>
          <p className="text-xs text-muted-foreground">per month</p>
        </div>
      </div>
    </section>
  );
}

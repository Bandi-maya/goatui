"use client";

import * as React from "react";

const opts = [["1 mo", 29], ["3 mo", 27], ["12 mo", 24]] as const;

export default function PricingCycleSlider() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Billing cycle" className="relative grid grid-cols-3 rounded-lg border border-border p-0.5">
            <span aria-hidden className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-md bg-primary transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ transform: `translateX(${i * 100}%)` }} />
            {opts.map(([l], j) => (
              <button key={l} type="button" role="radio" aria-checked={i === j} onClick={() => setI(j)} className={`relative min-h-8 whitespace-nowrap px-1 text-xs transition-colors duration-200 motion-reduce:transition-none ${i === j ? "text-primary-foreground" : "text-foreground"}`}>{l}</button>
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap tabular-nums">${opts[i][1]}</p>
          <p className="text-xs text-muted-foreground break-words">per month</p>
        </div>
      </div>
    </section>
  );
}

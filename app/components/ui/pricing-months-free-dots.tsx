"use client";

import * as React from "react";

export default function PricingMonthsFreeDots() {
  const [yearly, setYearly] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <button type="button" role="switch" aria-checked={yearly} onClick={() => setYearly((v) => !v)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${yearly ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>Pay yearly</button>
          <ul aria-label="Months paid" className="mt-3 grid grid-cols-6 gap-1.5">
            {Array.from({ length: 12 }, (_, i) => (
              <li key={i} className={`h-3 rounded-sm border transition-colors duration-150 motion-reduce:transition-none ${yearly && i >= 10 ? "border-dashed border-border bg-transparent" : "border-transparent bg-primary"}`} />
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground break-words">{yearly ? "Pay for 10 months, get 12." : "Pay for all 12 months."}</p>
        </div>
      </div>
    </section>
  );
}

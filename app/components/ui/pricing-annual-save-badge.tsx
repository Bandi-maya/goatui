"use client";

import * as React from "react";

export default function PricingAnnualSaveBadge() {
  const [yearly, setYearly] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <button type="button" role="switch" aria-checked={yearly} aria-label="Yearly billing" onClick={() => setYearly(!yearly)} className={`relative h-6 w-10 shrink-0 rounded-full transition-colors duration-200 motion-reduce:transition-none ${yearly ? "bg-primary" : "bg-border"}`}>
              <span className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-background transition-transform duration-200 motion-reduce:transition-none ${yearly ? "translate-x-4" : ""}`} />
            </button>
            <span className="whitespace-nowrap text-sm">Yearly</span>
            <span className="whitespace-nowrap rounded-lg bg-secondary px-2 py-0.5 text-xs">Save 20%</span>
          </div>
          <p className="mt-3 whitespace-nowrap text-2xl font-semibold tabular-nums">${yearly ? 16 : 20}<span className="text-xs font-normal text-muted-foreground"> per month</span></p>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

export default function PricingPriceLock() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-2xl font-semibold whitespace-nowrap">$19</p>
          <p className="text-xs text-muted-foreground">per month</p>
          <button type="button" role="switch" aria-checked={on} onClick={() => setOn(!on)} className="mt-2 flex min-h-8 items-center gap-2 text-left text-xs transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">
            <span aria-hidden className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 motion-reduce:transition-none ${on ? "border-transparent bg-primary" : "border-border bg-muted"}`}>
              <span className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background shadow-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "translate-x-4" : ""}`} />
            </span>
            <span className="break-words">Lock price for 12 months</span>
          </button>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{on ? "Your price stays $19 until next November." : "Price may change at renewal."}</p>
        </div>
      </div>
    </section>
  );
}

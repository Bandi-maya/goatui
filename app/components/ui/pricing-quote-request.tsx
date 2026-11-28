"use client";

import * as React from "react";

export default function PricingQuoteRequest() {
  const [size, setSize] = React.useState("11-50");
  const [sent, setSent] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Team size</p>
          <div role="radiogroup" aria-label="Team size" className="mt-2 flex flex-wrap gap-2">
            {["1-10", "11-50", "51+"].map((s) => (
              <button key={s} type="button" role="radio" aria-checked={size === s} onClick={() => { setSize(s); setSent(false); }} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${size === s ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{s}</button>
            ))}
          </div>
          <button type="button" onClick={() => setSent(true)} className="mt-3 min-h-9 whitespace-nowrap rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Request quote</button>
          {sent && <p role="status" className="mt-2 text-xs text-muted-foreground break-words">Quote for {size} people is on its way.</p>}
        </div>
      </div>
    </section>
  );
}

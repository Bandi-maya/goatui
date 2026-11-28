"use client";

import * as React from "react";

const total = 120;

export default function PricingInstallments() {
  const [k, setK] = React.useState<"now" | "three">("now");
  const opts = [["now", "Pay in full"], ["three", "3 payments"]] as const;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Payment" className="flex flex-wrap gap-2">
            {opts.map(([id, l]) => (
              <button key={id} type="button" role="radio" aria-checked={k === id} onClick={() => setK(id)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${k === id ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
            ))}
          </div>
          <p role="status" className="mt-3 text-2xl font-semibold whitespace-nowrap">${k === "now" ? total : total / 3}</p>
          <p className="text-xs text-muted-foreground break-words">{k === "now" ? "due today" : "today, then 2 more monthly"}</p>
        </div>
      </div>
    </section>
  );
}

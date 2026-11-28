"use client";

import * as React from "react";

const packs = [[5, 150], [10, 270], [20, 480]];

export default function PricingHoursPack() {
  const [sel, setSel] = React.useState(1);
  const [h, p] = packs[sel];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium">Support hours</p>
          <div role="radiogroup" aria-label="Hours" className="mt-2 flex flex-wrap gap-2">
            {packs.map(([x], i) => (
              <button key={x} type="button" role="radio" aria-checked={sel === i} onClick={() => setSel(i)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm tabular-nums transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${sel === i ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{x} hours</button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground break-words">${p} total, ${(p / h).toFixed(0)} per hour.</p>
        </div>
      </div>
    </section>
  );
}

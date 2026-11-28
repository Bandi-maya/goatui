"use client";

import * as React from "react";

const parts = [
  { n: "Base", v: 24, c: "bg-primary" },
  { n: "Seats", v: 16, c: "bg-foreground" },
  { n: "Add-ons", v: 8, c: "bg-muted-foreground" },
];
const total = parts.reduce((s, p) => s + p.v, 0);

export default function PricingBillSplitBar() {
  const [i, setI] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Your bill: ${total}</p>
          <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-muted">
            {parts.map((p, k) => (
              <div key={p.n} className={`${p.c} transition-opacity duration-150 motion-reduce:transition-none ${k === i ? "opacity-100" : "opacity-40"}`} style={{ width: `${(p.v / total) * 100}%` }} />
            ))}
          </div>
          <div role="group" aria-label="Bill part" className="mt-2 flex flex-wrap gap-2">
            {parts.map((p, k) => (
              <button key={p.n} type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{p.n}</button>
            ))}
          </div>
          <p role="status" className="mt-2 text-xs text-muted-foreground break-words">{parts[i].n}: ${parts[i].v} of ${total}</p>
        </div>
      </div>
    </section>
  );
}

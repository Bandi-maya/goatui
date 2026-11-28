"use client";

import { useState } from "react";

const DATA: Record<string, [string, string, string][]> = {
  "2026": [["Nov 1", "$49.00", "Paid"], ["Oct 1", "$49.00", "Paid"], ["Sep 1", "$49.00", "Paid"]],
  "2025": [["Dec 1", "$39.00", "Paid"], ["Nov 1", "$39.00", "Paid"]],
};

export default function PricingInvoiceList() {
  const [y, setY] = useState("2026");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Invoices</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Year">
            {Object.keys(DATA).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={y === k} onClick={() => setY(k)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs tabular-nums transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${y === k ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
            ))}
          </div>
          <ul className="mt-3 divide-y divide-border" aria-live="polite">
            {DATA[y].map(([d, a, s]) => (
              <li key={d} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 py-2 text-sm">
                <span className="whitespace-nowrap">{d}</span>
                <span className="whitespace-nowrap tabular-nums text-muted-foreground">{a} {s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

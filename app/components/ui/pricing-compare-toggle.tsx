"use client";

import * as React from "react";

const rows = [["Projects", "3", "Unlimited"], ["Members", "1", "10"], ["Support", "Email", "Priority"]];

export default function PricingCompareToggle() {
  const [pro, setPro] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <div role="group" aria-label="Plan" className="flex flex-wrap gap-2">
            {["Free", "Pro"].map((n) => (
              <button key={n} type="button" aria-pressed={(n === "Pro") === pro} onClick={() => setPro(n === "Pro")} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${(n === "Pro") === pro ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
            ))}
          </div>
          <dl className="mt-3 space-y-1.5 text-sm">
            {rows.map(([k, f, p]) => (
              <div key={k} className="flex flex-wrap justify-between gap-x-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="whitespace-nowrap font-medium">{pro ? p : f}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

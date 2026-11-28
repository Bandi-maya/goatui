"use client";

import * as React from "react";

const f = ["Unlimited projects", "Custom domains", "Team roles", "Audit log", "Priority support", "Export data"];

export default function PricingShowMoreFeatures() {
  const [all, setAll] = React.useState(false);
  const list = all ? f : f.slice(0, 3);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Pro, $29 a month</p>
          <ul className="mt-2 space-y-1">
            {list.map((x) => (
              <li key={x} className="text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{x}</li>
            ))}
          </ul>
          <button type="button" aria-expanded={all} onClick={() => setAll((v) => !v)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{all ? "Show fewer" : `Show all ${f.length}`}</button>
        </div>
      </div>
    </section>
  );
}

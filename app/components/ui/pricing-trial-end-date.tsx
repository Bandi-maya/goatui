"use client";

import * as React from "react";

const days = [7, 14, 30];

function fmt(n: number) {
  const d = new Date(Date.UTC(2026, 0, 1 + n));
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

export default function PricingTrialEndDate() {
  const [n, setN] = React.useState(14);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Trial length</p>
          <div role="radiogroup" aria-label="Trial days" className="mt-2 flex flex-wrap gap-2">
            {days.map((d) => (
              <button key={d} type="button" role="radio" aria-checked={n === d} onClick={() => setN(d)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${n === d ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{d} days</button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground break-words">Start Jan 1. First charge on <span className="font-medium text-foreground whitespace-nowrap">{fmt(n)}</span>.</p>
        </div>
      </div>
    </section>
  );
}

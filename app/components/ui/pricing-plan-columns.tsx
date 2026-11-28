"use client";

import { useState } from "react";

const plans = [
  { name: "Free", gb: 5 },
  { name: "Pro", gb: 50 },
  { name: "Team", gb: 200 },
];

export default function PricingPlanColumns() {
  const [sel, setSel] = useState(1);
  const max = 200;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Storage by plan</p>
          <div className="mt-3 flex h-28 items-end gap-2" role="group" aria-label="Plans">
            {plans.map((p, i) => (
              <button key={p.name} type="button" aria-pressed={sel === i} onClick={() => setSel(i)} className="flex h-full flex-1 flex-col justify-end gap-1 text-xs active:scale-[0.97] transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none">
                <span className={`block w-full rounded-md transition-[height,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${sel === i ? "bg-primary" : "bg-secondary"}`} style={{ height: `${Math.max((p.gb / max) * 80, 8)}%` }} />
                <span className="text-center text-muted-foreground">{p.name}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm" aria-live="polite"><span className="font-semibold">{plans[sel].name}</span> <span className="text-muted-foreground">includes</span> <span className="whitespace-nowrap font-semibold tabular-nums">{plans[sel].gb} GB</span></p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

const plans = [["Free", 0], ["Starter", 12], ["Pro", 29], ["Team", 79], ["Scale", 199]] as const;

export default function PricingBudgetRange() {
  const [lo, setLo] = useState(0);
  const [hi, setHi] = useState(80);
  const shown = plans.filter(([, p]) => p >= lo && p <= hi);
  const input = "w-full accent-primary";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Budget <span className="whitespace-nowrap tabular-nums text-muted-foreground">${lo} to ${hi}</span></p>
          <label className="mt-3 block text-xs text-muted-foreground">Min
            <input type="range" min={0} max={200} step={5} value={lo} onChange={(e) => setLo(Math.min(Number(e.target.value), hi))} className={input} />
          </label>
          <label className="mt-1 block text-xs text-muted-foreground">Max
            <input type="range" min={0} max={200} step={5} value={hi} onChange={(e) => setHi(Math.max(Number(e.target.value), lo))} className={input} />
          </label>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-live="polite">
            {shown.length ? shown.map(([n, p]) => (
              <li key={n} className="rounded-md border border-border px-2 py-1.5 text-xs animate-in fade-in duration-200 motion-reduce:animate-none">{n} <span className="tabular-nums text-muted-foreground">${p}</span></li>
            )) : <li className="text-xs text-muted-foreground">No plan in range.</li>}
          </ul>
        </div>
      </div>
    </section>
  );
}

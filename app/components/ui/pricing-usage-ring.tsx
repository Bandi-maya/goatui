"use client";

import * as React from "react";

const R = 28;
const C = 2 * Math.PI * R;

export default function PricingUsageRing() {
  const [u, setU] = React.useState(60);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex flex-wrap items-center gap-3">
            <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90" role="img" aria-label={`${u} percent used`}>
              <circle cx="32" cy="32" r={R} fill="none" strokeWidth="6" className="stroke-muted" />
              <circle cx="32" cy="32" r={R} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" strokeDasharray={C} strokeDashoffset={C * (1 - u / 100)} />
            </svg>
            <div>
              <p className="text-2xl font-semibold whitespace-nowrap tabular-nums">{u}%</p>
              <p className="text-xs text-muted-foreground break-words">of included usage</p>
            </div>
          </div>
          <label htmlFor="pur" className="mt-3 block text-xs text-muted-foreground">Usage</label>
          <input id="pur" type="range" min={0} max={100} value={u} onChange={(e) => setU(Number(e.target.value))} className="block w-full accent-primary" />
        </div>
      </div>
    </section>
  );
}

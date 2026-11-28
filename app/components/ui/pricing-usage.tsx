"use client";

import * as React from "react";

const TIERS = [
  { upTo: 1000, per: 0.02 },
  { upTo: 10000, per: 0.012 },
  { upTo: 100000, per: 0.008 },
];

function cost(n: number) {
  let left = n, prev = 0, total = 0;
  for (const t of TIERS) {
    const slice = Math.min(left, t.upTo - prev);
    if (slice <= 0) break;
    total += slice * t.per;
    left -= slice;
    prev = t.upTo;
  }
  return total;
}

export default function PricingUsage() {
  const [n, setN] = React.useState(5000);
  const total = cost(n);
  const pct = ((n - 500) / (50000 - 500)) * 100;

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Pay for what you send</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">Drag to estimate. Volume brings the rate down.</p>
        <div className="mt-5 rounded-md border border-border bg-card p-4 @xl:mt-8 @xl:p-6">
          <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
            <label htmlFor="usage-range" className="text-sm text-muted-foreground">Messages per month</label>
            <output className="ml-auto text-xl font-semibold tabular-nums @xl:text-2xl">{n.toLocaleString("en-US")}</output>
          </div>
          <input
            id="usage-range"
            type="range"
            min={500}
            max={50000}
            step={500}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="mt-4 h-11 w-full cursor-pointer appearance-none bg-transparent [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-moz-range-track]:h-1.5 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-secondary [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,hsl(var(--primary))_var(--p),hsl(var(--secondary))_var(--p))] [&::-webkit-slider-thumb]:-mt-[7px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:duration-150 active:[&::-webkit-slider-thumb]:scale-110"
            style={{ ["--p" as string]: `${pct}%` }}
          />
          <div className="mt-4 flex flex-col gap-1 border-t @xl:flex-row @xl:items-baseline @xl:justify-between border-border pt-4">
            <span className="text-sm text-muted-foreground">Estimated total</span>
            <span className="flex flex-wrap items-baseline gap-x-1 text-2xl font-semibold @xl:text-3xl tabular-nums tracking-tight">${total.toFixed(2)}<span className="text-sm font-normal text-muted-foreground">/ mo</span></span>
          </div>
        </div>
      </div>
    </section>
  );
}

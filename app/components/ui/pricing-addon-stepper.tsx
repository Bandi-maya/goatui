"use client";

import * as React from "react";

export default function PricingAddonStepper() {
  const [n, setN] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Extra storage, $4 per 100 GB</p>
          <div className="mt-2 flex items-center gap-1.5">
            <button type="button" aria-label="Remove 100 GB" disabled={n === 0} onClick={() => setN(n - 1)} className="size-8 shrink-0 rounded-lg border border-border text-sm transition-transform duration-150 active:scale-[0.95] disabled:opacity-50">-</button>
            <span className="min-w-0 grow whitespace-nowrap text-center text-xs tabular-nums">{n * 100} GB</span>
            <button type="button" aria-label="Add 100 GB" onClick={() => setN(n + 1)} className="size-8 shrink-0 rounded-lg border border-border text-sm transition-transform duration-150 active:scale-[0.95]">+</button>
          </div>
          <p className="mt-3 text-sm break-words">Adds <span className="whitespace-nowrap font-medium tabular-nums">${n * 4}</span> per month.</p>
        </div>
      </div>
    </section>
  );
}

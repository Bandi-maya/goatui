"use client";

import * as React from "react";

export default function PricingStepperQty() {
  const [n, setN] = React.useState(3);
  const btn = "grid size-10 place-items-center rounded-lg border border-border text-lg transition-transform duration-150 active:scale-[0.92] disabled:opacity-40";
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Licences</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" aria-label="Fewer licences" disabled={n <= 1} onClick={() => setN(n - 1)} className={btn}>-</button>
            <output aria-live="polite" className="min-w-8 text-center text-xl font-semibold tabular-nums">{n}</output>
            <button type="button" aria-label="More licences" disabled={n >= 20} onClick={() => setN(n + 1)} className={btn}>+</button>
          </div>
          <p className="mt-3 text-sm text-muted-foreground break-words">${n * 8} per month at $8 each.</p>
        </div>
      </div>
    </section>
  );
}

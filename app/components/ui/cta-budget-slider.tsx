"use client";

import * as React from "react";

export default function CtaBudgetSlider() {
  const [v, setV] = React.useState(500);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="cta-budget" className="text-sm font-medium break-words">Monthly budget</label>
          <input id="cta-budget" type="range" min={100} max={1000} step={100} value={v} onChange={(e) => setV(Number(e.target.value))} className="mt-2 block w-full accent-primary" />
          <p className="mt-1 text-xs text-muted-foreground whitespace-nowrap tabular-nums">${v}</p>
          <button type="button" className="mt-2 min-h-8 max-w-full break-words rounded-lg bg-primary px-3 py-1 text-left text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Get ${v} plan</button>
        </div>
      </div>
    </section>
  );
}

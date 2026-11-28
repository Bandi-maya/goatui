"use client";

import * as React from "react";

const tips = [0, 5, 10];

export default function PricingSupportTip() {
  const [t, setT] = React.useState(0);
  const total = 40 * (1 + t / 100);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Add a tip for the team</p>
          <div role="radiogroup" aria-label="Tip" className="mt-2 flex flex-wrap gap-2">
            {tips.map((p) => (
              <button key={p} type="button" role="radio" aria-checked={t === p} onClick={() => setT(p)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${t === p ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{p}%</button>
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap tabular-nums">${total.toFixed(2)}</p>
          <p className="text-xs text-muted-foreground break-words">Plan $40.00{t ? ` plus ${t}% tip` : ", no tip"}.</p>
        </div>
      </div>
    </section>
  );
}

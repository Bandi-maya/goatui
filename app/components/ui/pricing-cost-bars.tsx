"use client";

import * as React from "react";

const rows = [["Monthly", 348], ["Yearly", 290]] as const;

export default function PricingCostBars() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Cost over a year</p>
          <div className="mt-2 space-y-2">
            {rows.map(([l, v]) => (
              <div key={l}>
                <div className="flex flex-wrap justify-between gap-x-2 text-xs"><span>{l}</span><span className="whitespace-nowrap tabular-nums">${v}</span></div>
                <div className="mt-1 h-2 rounded-sm bg-muted"><div className="h-full rounded-sm bg-primary transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: on ? `${(v / 348) * 100}%` : "0%" }} /></div>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setOn((v) => !v)} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">{on ? "Reset" : "Compare"}</button>
        </div>
      </div>
    </section>
  );
}

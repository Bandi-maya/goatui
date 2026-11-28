"use client";

import * as React from "react";

export default function PricingTrialVsPaidNote() {
  const [trial, setTrial] = React.useState(true);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="group" aria-label="Mode" className="flex flex-wrap gap-2">
            {[["Trial", true], ["Paid", false]].map(([l, v]) => (
              <button key={l as string} type="button" aria-pressed={trial === v} onClick={() => setTrial(v as boolean)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${trial === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
            ))}
          </div>
          <p className="mt-3 whitespace-nowrap text-2xl font-semibold tabular-nums">{trial ? "$0" : "$20"}</p>
          <p className="text-xs text-muted-foreground break-words">{trial ? "For 14 days, no card needed." : "Per month after the trial."}</p>
        </div>
      </div>
    </section>
  );
}

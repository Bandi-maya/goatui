"use client";

import * as React from "react";

export default function PricingPerDayCost() {
  const [day, setDay] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Show price" className="flex flex-wrap gap-2">
            {[["Per month", false], ["Per day", true]].map(([l, v]) => (
              <button key={String(l)} type="button" role="radio" aria-checked={day === v} onClick={() => setDay(v as boolean)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${day === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l as string}</button>
            ))}
          </div>
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap tabular-nums">${day ? (29 / 30).toFixed(2) : "29.00"}</p>
          <p className="text-xs text-muted-foreground break-words">{day ? "About a coffee a day, less." : "Billed monthly."}</p>
        </div>
      </div>
    </section>
  );
}

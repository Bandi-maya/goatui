"use client";

import * as React from "react";

export default function PricingSeatChips() {
  const [n, setN] = React.useState(5);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Seats</p>
          <div role="radiogroup" aria-label="Seats" className="mt-2 flex flex-wrap gap-2">
            {[1, 5, 10, 25].map((s) => (
              <button key={s} type="button" role="radio" aria-checked={n === s} onClick={() => setN(s)} className={`min-h-9 min-w-9 rounded-lg border px-3 py-1.5 text-sm tabular-nums transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${n === s ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{s}</button>
            ))}
          </div>
          <p className="mt-3 text-sm">Total <span className="whitespace-nowrap font-semibold tabular-nums">${n * 9}</span> per month</p>
        </div>
      </div>
    </section>
  );
}

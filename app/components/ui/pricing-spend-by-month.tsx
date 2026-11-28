"use client";

import { useState } from "react";

const M = [
  ["Jul", 42],
  ["Aug", 58],
  ["Sep", 49],
  ["Oct", 71],
  ["Nov", 64],
] as const;

export default function PricingSpendByMonth() {
  const [i, setI] = useState(4);
  const max = 80;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">{M[i][0]} spend</p>
          <p className="text-2xl font-semibold tabular-nums" aria-live="polite">${M[i][1]}</p>
          <div className="mt-3 flex h-20 items-end gap-1.5 @xl:gap-2" role="group" aria-label="Months">
            {M.map(([m, v], k) => (
              <button
                key={m}
                type="button"
                aria-label={`${m} $${v}`}
                aria-pressed={i === k}
                onClick={() => setI(k)}
                className="flex h-full flex-1 items-end rounded-md transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
              >
                <span className={`block w-full rounded-md transition-[height,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${i === k ? "bg-primary" : "bg-muted"}`} style={{ height: `${(v / max) * 100}%` }} />
              </button>
            ))}
          </div>
          <div className="mt-1 flex gap-1.5 @xl:gap-2" aria-hidden>
            {M.map(([m]) => (
              <span key={m} className="flex-1 text-center text-[10px] text-muted-foreground">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

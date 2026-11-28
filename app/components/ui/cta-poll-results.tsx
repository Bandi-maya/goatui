"use client";

import { useState } from "react";

const opts = [["Speed", 46], ["Design", 32], ["Support", 22]] as const;

export default function CtaPollResults() {
  const [pick, setPick] = useState<number | null>(null);
  const total = 100 + (pick === null ? 0 : 1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">What matters most?</p>
          <ul className="mt-3 space-y-2">
            {opts.map(([n, v], i) => {
              const pct = Math.round(((v + (pick === i ? 1 : 0)) / total) * 100);
              return (
                <li key={n}>
                  <button type="button" disabled={pick !== null} onClick={() => setPick(i)} className="relative w-full overflow-hidden rounded-md border border-border px-3 py-2 text-left text-sm transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] enabled:active:scale-[0.98] motion-reduce:transition-none">
                    {pick !== null && <span aria-hidden="true" className={`absolute inset-y-0 left-0 transition-[width] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${pick === i ? "bg-primary/25" : "bg-secondary"}`} style={{ width: `${pct}%` }} />}
                    <span className="relative flex flex-wrap items-baseline justify-between gap-x-2">
                      <span>{n}</span>
                      {pick !== null && <span className="tabular-nums text-xs text-muted-foreground">{pct}%</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground" aria-live="polite">{pick === null ? "Vote to see results." : "Thanks for voting."}</p>
        </div>
      </div>
    </section>
  );
}

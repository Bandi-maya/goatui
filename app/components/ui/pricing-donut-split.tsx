"use client";

import { useState } from "react";

const PARTS = [["Seats", 36, "stroke-primary"], ["Storage", 12, "stroke-foreground"], ["Support", 8, "stroke-muted-foreground"]] as const;
const TOTAL = 56;
const C = 2 * Math.PI * 15;

export default function PricingDonutSplit() {
  const [i, setI] = useState<number | null>(null);
  const offs = PARTS.map((_, k) => PARTS.slice(0, k).reduce((a, x) => a + (x[1] / TOTAL) * C, 0));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Where your bill goes</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <svg viewBox="0 0 40 40" className="size-20 shrink-0 -rotate-90" role="img" aria-label="Cost split">
              {PARTS.map(([n, v, cls], k) => {
                const len = (v / TOTAL) * C;
                return <circle key={n} cx="20" cy="20" r="15" fill="none" strokeWidth={i === k ? 7 : 5} strokeDasharray={`${len - 0.8} ${C - len + 0.8}`} strokeDashoffset={-offs[k]} className={`${cls} transition-[stroke-width] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${i !== null && i !== k ? "opacity-40" : ""}`} />;
              })}
            </svg>
            <ul className="space-y-1">
              {PARTS.map(([n, v], k) => (
                <li key={n}>
                  <button type="button" aria-pressed={i === k} onClick={() => setI(i === k ? null : k)} className={`rounded-md px-1.5 py-1 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === k ? "bg-muted" : ""}`}>{n} <span className="whitespace-nowrap tabular-nums text-muted-foreground">${v}</span></button>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-sm" aria-live="polite">{i === null ? `Total $${TOTAL} per month` : `${PARTS[i][0]} is ${Math.round((PARTS[i][1] / TOTAL) * 100)}% of your bill`}</p>
        </div>
      </div>
    </section>
  );
}

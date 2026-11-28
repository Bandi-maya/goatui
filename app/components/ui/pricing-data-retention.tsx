"use client";

import { useState } from "react";

const OPTS = [["7 days", 0], ["30 days", 9], ["90 days", 25]] as const;

export default function PricingDataRetention() {
  const [i, setI] = useState(0);
  const extra = OPTS[i][1];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Keep logs for</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Data retention">
            {OPTS.map(([k], n) => (
              <button key={k} type="button" role="radio" aria-checked={i === n} onClick={() => setI(n)} className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
            ))}
          </div>
          <p className="mt-3 text-sm" aria-live="polite">{extra === 0 ? "Included in your plan." : <>Adds <span className="whitespace-nowrap font-semibold tabular-nums">${extra}</span> per month.</>}</p>
        </div>
      </div>
    </section>
  );
}

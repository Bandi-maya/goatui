"use client";

import { useState } from "react";

const OPTS = [["Today", "Your plan starts now."], ["Next week", "Your plan starts in 7 days. No charge until then."], ["Next month", "Your plan starts in 30 days. No charge until then."]] as const;

export default function CtaStartWhen() {
  const [i, setI] = useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">When should we start?</p>
          <div className="mt-2 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Start date">
            {OPTS.map(([k], n) => (
              <button key={k} type="button" role="radio" aria-checked={i === n} onClick={() => setI(n)} className={`whitespace-nowrap rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === n ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{k}</button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground break-words" aria-live="polite">{OPTS[i][1]}</p>
          <button type="button" className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Confirm</button>
        </div>
      </div>
    </section>
  );
}

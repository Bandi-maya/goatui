"use client";

import * as React from "react";

const R = 28;
const C = 2 * Math.PI * R;

export default function TestimonialsScoreRing() {
  const [on, setOn] = React.useState(false);
  const score = 4.8;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div className="flex flex-wrap items-center gap-3">
            <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90" role="img" aria-label={`${score} out of 5`}>
              <circle cx="32" cy="32" r={R} fill="none" strokeWidth="6" className="stroke-muted" />
              <circle cx="32" cy="32" r={R} fill="none" strokeWidth="6" strokeLinecap="round" className="stroke-primary transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" strokeDasharray={C} strokeDashoffset={on ? C * (1 - score / 5) : C} />
            </svg>
            <div>
              <p className="text-2xl font-semibold whitespace-nowrap tabular-nums">{score}</p>
              <p className="text-xs text-muted-foreground break-words">from 1,240 reviews</p>
            </div>
          </div>
          <button type="button" onClick={() => setOn((v) => !v)} className="mt-3 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{on ? "Reset" : "Show score"}</button>
        </div>
      </div>
    </section>
  );
}

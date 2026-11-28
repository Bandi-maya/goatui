"use client";

import { useState } from "react";

const GOAL = 500;

export default function CtaPledgeRing() {
  const [raised, setRaised] = useState(380);
  const [mine, setMine] = useState(0);
  const pct = Math.min(raised / GOAL, 1);
  const C = 2 * Math.PI * 40;
  const done = raised >= GOAL;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-col items-start gap-3 @xl:flex-row @xl:items-center @xl:gap-4 rounded-md border border-border bg-card p-4 @xl:p-5">
          <svg viewBox="0 0 100 100" className="size-16 shrink-0 @xl:size-20 -rotate-90" role="img" aria-label={`${Math.round(pct * 100)} percent of goal`}>
            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" className="stroke-secondary" />
            <circle cx="50" cy="50" r="40" fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - pct)} className="stroke-primary transition-[stroke-dashoffset] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" />
          </svg>
          <div className="min-w-0 w-full @xl:flex-1">
            <p className="text-sm font-medium"><span className="whitespace-nowrap tabular-nums">${raised}</span> <span className="text-muted-foreground">of ${GOAL}</span></p>
            <button type="button" disabled={done} onClick={() => { setRaised((r) => r + 20); setMine((x) => x + 20); }} className="mt-2 min-h-9 whitespace-nowrap rounded-md bg-primary px-3 text-sm text-primary-foreground transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none">{done ? "Goal reached" : "Pledge $20"}</button>
            <p className="mt-1.5 text-xs text-muted-foreground" aria-live="polite">{mine ? `You pledged $${mine}.` : "Every pledge counts."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

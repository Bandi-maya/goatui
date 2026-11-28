"use client";

import { useState } from "react";

export default function CtaSavingsCalc() {
  const [n, setN] = useState("10");
  const people = Math.max(0, Math.min(500, parseInt(n, 10) || 0));
  const saved = people * 96;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="people" className="text-sm font-medium">How many people on your team?</label>
          <input id="people" inputMode="numeric" value={n} onChange={(e) => setN(e.target.value.replace(/\D/g, "").slice(0, 3))} className="mt-2 w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums" />
          <p className="mt-3 text-sm" aria-live="polite">You could save <span className="whitespace-nowrap font-semibold tabular-nums">${saved.toLocaleString("en-US")}</span> a year.</p>
          <button type="button" className="mt-3 rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Start saving</button>
        </div>
      </div>
    </section>
  );
}

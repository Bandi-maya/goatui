"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", 0],
  ["Looks like our own code.", "Omar", 2],
  ["Mobile just works.", "Jun", 1],
  ["Great defaults, still true after years.", "Ana", 2],
  ["Easy to theme.", "Tom", 0],
] as const;
const LABELS = ["Under 1 year", "1 to 3 years", "3 years or more"];

export default function TestimonialsTenureChips() {
  const [t, setT] = useState<number | null>(null);
  const shown = ITEMS.filter((i) => t === null || i[2] === t);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Customer for">
          {LABELS.map((l, i) => (
            <button key={l} type="button" aria-pressed={t === i} onClick={() => setT(t === i ? null : i)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${t === i ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{l}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {shown.map(([q, n, g]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}, customer for {LABELS[g].toLowerCase()}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

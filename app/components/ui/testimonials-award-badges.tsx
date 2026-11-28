"use client";

import { useState } from "react";

const A = [
  ["Best support", "2026", "Voted by 1,200 customers."],
  ["Easiest setup", "2026", "Rated on time to first result."],
  ["Top rated", "2025", "Average 4.9 across all reviews."],
] as const;

export default function TestimonialsAwardBadges() {
  const [i, setI] = useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2">
          {A.map(([n, y], k) => (
            <button
              key={n}
              type="button"
              aria-pressed={i === k}
              onClick={() => setI(i === k ? null : k)}
              className={`rounded-md border px-3 py-2 text-left transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${i === k ? "border-primary bg-muted" : "border-border bg-card"}`}
            >
              <span className="block text-sm font-medium">{n}</span>
              <span className="block text-xs text-muted-foreground">{y}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 min-h-5 text-sm text-muted-foreground break-words" aria-live="polite">
          {i === null ? "Tap a badge for details" : A[i][2]}
        </p>
      </div>
    </section>
  );
}

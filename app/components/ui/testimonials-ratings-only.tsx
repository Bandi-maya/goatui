"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt. We shipped in an afternoon.", "Lena", 5],
  ["Looks like our own code.", "Omar", 5],
  ["Mobile just works.", "Jun", 4],
];

export default function TestimonialsRatingsOnly() {
  const [only, setOnly] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <button type="button" role="switch" aria-checked={only} onClick={() => setOnly(!only)} className="flex items-center gap-2 text-left text-sm active:scale-[0.97] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none">
          <span className={`flex h-5 w-9 shrink-0 items-center rounded-md border border-border px-0.5 transition-colors duration-200 motion-reduce:transition-none ${only ? "bg-primary" : "bg-muted"}`}>
            <span className={`size-4 rounded-sm bg-background transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${only ? "translate-x-4" : ""}`} />
          </span>
          <span className="whitespace-nowrap">Ratings only</span>
        </button>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {ITEMS.map(([q, n, r]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              {!only && <p className="mb-1 text-sm break-words">&ldquo;{q}&rdquo;</p>}
              <p className="text-xs text-muted-foreground">{n}, <span className="whitespace-nowrap tabular-nums">{r} out of 5</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

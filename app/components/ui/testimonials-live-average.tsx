"use client";

import { useState } from "react";

const ITEMS = [["Fast to adopt.", "Lena", 5], ["Looks like our own code.", "Omar", 4], ["Mobile just works.", "Jun", 5], ["Docs could be better.", "Ana", 3]] as const;

export default function TestimonialsLiveAverage() {
  const [on, setOn] = useState<string[]>(ITEMS.map((i) => i[1]));
  const toggle = (n: string) => setOn(on.includes(n) ? on.filter((x) => x !== n) : [...on, n]);
  const picked = ITEMS.filter((i) => on.includes(i[1]));
  const avg = picked.length ? picked.reduce((s, i) => s + i[2], 0) / picked.length : 0;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <p className="text-sm" aria-live="polite">Average <span className="whitespace-nowrap text-2xl font-semibold tabular-nums">{picked.length ? avg.toFixed(1) : "none"}</span> <span className="whitespace-nowrap text-xs text-muted-foreground">from {picked.length} of {ITEMS.length}</span></p>
        <ul className="mt-3 space-y-2">
          {ITEMS.map(([q, n, r]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <label className="flex cursor-pointer items-start gap-2 text-sm">
                <input type="checkbox" checked={on.includes(n)} onChange={() => toggle(n)} className="mt-0.5 size-4 shrink-0 accent-[hsl(var(--primary))]" />
                <span className="break-words">&ldquo;{q}&rdquo; <span className="whitespace-nowrap text-xs text-muted-foreground tabular-nums">{n}, {r}</span></span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

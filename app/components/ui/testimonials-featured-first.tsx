"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", false],
  ["Looks like our own code.", "Omar", true],
  ["Mobile just works.", "Jun", false],
  ["Great defaults.", "Ana", true],
] as const;

export default function TestimonialsFeaturedFirst() {
  const [first, setFirst] = useState(false);
  const list = first ? [...ITEMS].sort((a, b) => Number(b[2]) - Number(a[2])) : ITEMS;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <label className="flex cursor-pointer items-start gap-2 text-sm">
          <input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[hsl(var(--primary))]" />
          <span>Featured first</span>
        </label>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {list.map(([q, n, f]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}{f ? ", featured" : ""}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

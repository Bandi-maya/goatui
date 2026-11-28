"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", 5, 3],
  ["Looks like our own code.", "Omar", 4, 1],
  ["Mobile just works.", "Jun", 5, 2],
  ["Great defaults.", "Ana", 3, 4],
] as const;

export default function TestimonialsSortSelect() {
  const [s, setS] = useState("new");
  const list = [...ITEMS].sort((a, b) => (s === "new" ? a[3] - b[3] : s === "high" ? b[2] - a[2] : a[2] - b[2]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <label htmlFor="tsort" className="text-xs text-muted-foreground">Sort by</label>
        <select id="tsort" value={s} onChange={(e) => setS(e.target.value)} className="mt-1 block rounded-md border border-border bg-background px-2 py-1.5 text-sm">
          <option value="new">Newest</option>
          <option value="high">Highest rated</option>
          <option value="low">Lowest rated</option>
        </select>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {list.map(([q, n, r]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}, <span className="whitespace-nowrap tabular-nums">{r} out of 5</span></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

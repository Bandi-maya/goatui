"use client";

import { useState } from "react";

const PLANS = [
  ["Team", 49],
  ["Free", 0],
  ["Pro", 19],
  ["Business", 99],
] as const;

export default function PricingSortPlans() {
  const [asc, setAsc] = useState(true);
  const rows = [...PLANS].sort((a, b) => (asc ? a[1] - b[1] : b[1] - a[1]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <button
          type="button"
          onClick={() => setAsc(!asc)}
          className="rounded-md border border-border bg-card px-3 py-1.5 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
        >
          Price: {asc ? "low to high" : "high to low"}
        </button>
        <ul className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {rows.map(([n, p]) => (
            <li key={n} className="flex flex-wrap items-baseline justify-between gap-x-3 px-4 py-2.5 text-sm">
              <span>{n}</span>
              <span className="tabular-nums text-muted-foreground">${p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

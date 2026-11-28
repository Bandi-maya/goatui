"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", "week"],
  ["Looks like our own code.", "Omar", "month"],
  ["Mobile just works.", "Jun", "month"],
  ["Great defaults.", "Ana", "year"],
] as const;
const RANK = { week: 0, month: 1, year: 2 } as const;
const PERIODS = [["Past week", 0], ["Past month", 1], ["Past year", 2]] as const;

export default function TestimonialsPeriodChips() {
  const [p, setP] = useState(2);
  const shown = ITEMS.filter((i) => RANK[i[2]] <= p);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Period">
          {PERIODS.map(([l, v]) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={p === v}
              onClick={() => setP(v)}
              className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${p === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {l}
            </button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {shown.map(([q, n]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

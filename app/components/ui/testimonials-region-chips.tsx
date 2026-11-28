"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", "Europe"],
  ["Looks like our own code.", "Omar", "Asia"],
  ["Mobile just works.", "Jun", "Asia"],
  ["Great defaults.", "Ana", "Americas"],
  ["Easy to theme.", "Tom", "Europe"],
] as const;
const REGIONS = ["All", "Americas", "Europe", "Asia"];

export default function TestimonialsRegionChips() {
  const [r, setR] = useState("All");
  const shown = ITEMS.filter((i) => r === "All" || i[2] === r);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Region">
          {REGIONS.map((l) => (
            <button key={l} type="button" role="radio" aria-checked={r === l} onClick={() => setR(l)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${r === l ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{l}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {shown.map(([q, n, g]) => (
            <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
              <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}, {g}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

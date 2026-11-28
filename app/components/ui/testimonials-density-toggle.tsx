"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt. We shipped a page in an afternoon.", "Lena"],
  ["Looks like our own code. No restyling needed.", "Omar"],
  ["Mobile just works.", "Jun"],
];

export default function TestimonialsDensityToggle() {
  const [compact, setCompact] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Density">
          {[["Comfortable", false], ["Compact", true]].map(([l, v]) => (
            <button key={String(l)} type="button" role="radio" aria-checked={compact === v} onClick={() => setCompact(v as boolean)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${compact === v ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{l as string}</button>
          ))}
        </div>
        <ul className={compact ? "mt-3 space-y-1" : "mt-3 space-y-3"}>
          {ITEMS.map(([q, n]) => (
            <li key={n} className={`rounded-md border border-border bg-card transition-[padding] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${compact ? "px-3 py-1.5" : "px-4 py-4"}`}>
              <p className={compact ? "text-xs break-words" : "text-sm break-words"}>&ldquo;{q}&rdquo;</p>
              <p className="mt-1 text-xs text-muted-foreground">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

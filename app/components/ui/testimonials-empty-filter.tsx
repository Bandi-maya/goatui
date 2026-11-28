"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", "Design"],
  ["Looks like our own code.", "Omar", "Design"],
  ["Mobile just works.", "Jun", "Mobile"],
] as const;
const TAGS = ["Design", "Mobile", "Billing"];

export default function TestimonialsEmptyFilter() {
  const [t, setT] = useState("Design");
  const shown = ITEMS.filter((i) => i[2] === t);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Topic">
          {TAGS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={t === k} onClick={() => setT(k)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${t === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{k}</button>
          ))}
        </div>
        <div className="mt-3" aria-live="polite">
          {shown.length ? (
            <ul className="space-y-2">
              {shown.map(([q, n]) => (
                <li key={n} className="rounded-md border border-border bg-card px-4 py-3">
                  <p className="text-sm break-words">&ldquo;{q}&rdquo;</p>
                  <p className="mt-1 text-xs text-muted-foreground">{n}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-md border border-dashed border-border p-4">
              <p className="text-sm font-medium break-words">No quotes about {t} yet.</p>
              <button type="button" onClick={() => setT("Design")} className="mt-2 rounded-md border border-border px-3 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Show all Design quotes</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

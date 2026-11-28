"use client";

import { useState } from "react";

const ITEMS = [["Fast to adopt.", "Lena", "Praise"], ["Looks like our own code.", "Omar", "Praise"], ["Add a dark preset.", "Jun", "Idea"], ["Great defaults.", "Ana", "Praise"], ["More chart types please.", "Tom", "Idea"]] as const;
const TABS = ["All", "Praise", "Idea"];

export default function TestimonialsTabCounts() {
  const [t, setT] = useState("All");
  const count = (k: string) => (k === "All" ? ITEMS.length : ITEMS.filter((i) => i[2] === k).length);
  const shown = ITEMS.filter((i) => t === "All" || i[2] === t);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Type">
          {TABS.map((k) => (
            <button key={k} type="button" role="tab" aria-selected={t === k} onClick={() => setT(k)} className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${t === k ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>
              {k}
              <span className={`rounded-sm px-1 text-[10px] tabular-nums ${t === k ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground"}`}>{count(k)}</span>
            </button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" role="tabpanel" aria-live="polite">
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

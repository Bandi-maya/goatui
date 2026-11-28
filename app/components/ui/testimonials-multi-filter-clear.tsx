"use client";

import { useState } from "react";

const ITEMS = [
  ["Fast to adopt.", "Lena", ["Design", "Speed"]],
  ["Looks like our own code.", "Omar", ["Design"]],
  ["Mobile just works.", "Jun", ["Mobile"]],
  ["Great defaults.", "Ana", ["Design", "Mobile"]],
  ["Shipped in a day.", "Tom", ["Speed"]],
] as const;
const TAGS = ["Design", "Speed", "Mobile"];

export default function TestimonialsMultiFilterClear() {
  const [on, setOn] = useState<string[]>([]);
  const toggle = (t: string) => setOn(on.includes(t) ? on.filter((x) => x !== t) : [...on, t]);
  const shown = ITEMS.filter((i) => on.length === 0 || on.some((t) => (i[2] as readonly string[]).includes(t)));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Topics">
          {TAGS.map((t) => (
            <button key={t} type="button" aria-pressed={on.includes(t)} onClick={() => toggle(t)} className={`rounded-md border px-2.5 py-1.5 text-left text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${on.includes(t) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}>{t}</button>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="whitespace-nowrap text-xs text-muted-foreground tabular-nums" aria-live="polite">Showing {shown.length} of {ITEMS.length}</p>
          {on.length > 0 && <button type="button" onClick={() => setOn([])} className="rounded-md py-1 text-xs underline underline-offset-2 transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none">Clear filters</button>}
        </div>
        <ul className="mt-2 space-y-2">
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

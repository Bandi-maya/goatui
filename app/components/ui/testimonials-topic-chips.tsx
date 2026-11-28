"use client";

import { useState } from "react";

const ITEMS = [
  ["Setup", "Live in an afternoon.", "Lena"],
  ["Design", "Looks like our own code.", "Omar"],
  ["Support", "Fixed the same day.", "Jun"],
  ["Design", "Great defaults.", "Ana"],
] as const;

export default function TestimonialsTopicChips() {
  const topics = Array.from(new Set(ITEMS.map((i) => i[0])));
  const [on, setOn] = useState<string[]>([]);
  const shown = on.length ? ITEMS.filter((i) => on.includes(i[0])) : ITEMS;
  const toggle = (t: string) => setOn(on.includes(t) ? on.filter((x) => x !== t) : [...on, t]);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Topics">
          {topics.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={on.includes(t)}
              onClick={() => toggle(t)}
              className={`rounded-md border px-2.5 py-1.5 text-xs transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${on.includes(t) ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {t} {ITEMS.filter((i) => i[0] === t).length}
            </button>
          ))}
        </div>
        <ul className="mt-3 space-y-2" aria-live="polite">
          {shown.map(([, q, n]) => (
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

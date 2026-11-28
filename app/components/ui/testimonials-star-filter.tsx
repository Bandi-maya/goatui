"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon } from "@hugeicons/core-free-icons";

const items = [
  { q: "Saved us a week.", n: "Asha", r: 5 },
  { q: "Clean and simple.", n: "Ben", r: 4 },
  { q: "Works as promised.", n: "Cara", r: 5 },
  { q: "Good, needs more docs.", n: "Dev", r: 4 },
];

export default function TestimonialsStarFilter() {
  const [r, setR] = React.useState(0);
  const list = r ? items.filter((i) => i.r === r) : items;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2">
          {[0, 5, 4].map((v) => (
            <button key={v} type="button" aria-pressed={r === v} onClick={() => setR(v)} className={`inline-flex min-h-8 items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${r === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>
              {v === 0 ? "All" : <>{v}<HugeiconsIcon icon={StarIcon} size={14} /></>}
            </button>
          ))}
        </div>
        <ul className="mt-3 space-y-2">
          {list.map((i) => (
            <li key={i.n} className="rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none">
              <p className="text-sm break-words">{i.q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{i.n}, {i.r} stars</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

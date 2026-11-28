"use client";

import * as React from "react";

const items = [
  { n: "Asha", q: "Saved us a week.", r: 5, y: 2023 },
  { n: "Ben", q: "Clean and simple.", r: 4, y: 2025 },
  { n: "Cara", q: "Works as promised.", r: 5, y: 2024 },
];

export default function TestimonialsSortToggle() {
  const [by, setBy] = React.useState<"new" | "top">("new");
  const list = [...items].sort((a, b) => (by === "new" ? b.y - a.y : b.r - a.r || b.y - a.y));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2">
          {([["new", "Newest"], ["top", "Top rated"]] as const).map(([k, l]) => (
            <button key={k} type="button" aria-pressed={by === k} onClick={() => setBy(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${by === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2">
          {list.map((i) => (
            <li key={i.n} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{i.q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{i.n}, {i.r} stars, {i.y}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

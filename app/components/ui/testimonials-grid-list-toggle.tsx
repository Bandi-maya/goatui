"use client";

import * as React from "react";

const items = [["Asha", "Saved us a week."], ["Ben", "Clean and simple."], ["Cara", "Works as promised."], ["Dev", "Good docs."]];

export default function TestimonialsGridListToggle() {
  const [grid, setGrid] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="radiogroup" aria-label="Layout" className="flex flex-wrap gap-2">
          {[["List", false], ["Grid", true]].map(([l, v]) => (
            <button key={String(l)} type="button" role="radio" aria-checked={grid === v} onClick={() => setGrid(v as boolean)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${grid === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l as string}</button>
          ))}
        </div>
        <ul className={`mt-3 grid gap-2 ${grid ? "grid-cols-2" : "grid-cols-1"}`}>
          {items.map(([n, q]) => (
            <li key={n} className="rounded-md border border-border bg-card p-3">
              <p className="text-sm break-words">{q}</p>
              <p className="mt-1 text-xs text-muted-foreground break-words">{n}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

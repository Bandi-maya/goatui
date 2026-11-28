"use client";

import * as React from "react";

const labels = ["Poor", "Fair", "Good", "Very good", "Great"];

export default function TestimonialsRateLabels() {
  const [n, setN] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">Rate your setup</p>
          <div role="radiogroup" aria-label="Rating" className="mt-2 flex gap-0.5">
            {labels.map((l, i) => (
              <button key={l} type="button" role="radio" aria-checked={n === i + 1} aria-label={`${i + 1} ${l}`} onClick={() => setN(i + 1)} className={`grid size-6 place-items-center rounded-full border text-xs transition-[transform,background-color] duration-150 active:scale-[0.9] motion-reduce:transition-none @xl:size-8 ${n === i + 1 ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{i + 1}</button>
            ))}
          </div>
          <p role="status" className="mt-2 min-h-4 text-xs text-muted-foreground">{n ? labels[n - 1] : "Tap a number"}</p>
        </div>
      </div>
    </section>
  );
}

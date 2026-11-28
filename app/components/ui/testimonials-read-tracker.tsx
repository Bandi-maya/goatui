"use client";

import * as React from "react";

const qs = ["Live in a day.", "Cut our costs.", "Support is quick."];

export default function TestimonialsReadTracker() {
  const [read, setRead] = React.useState<number[]>([]);
  const mark = (i: number) => setRead((r) => (r.includes(i) ? r : [...r, i]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className="space-y-1">
            {qs.map((q, i) => (
              <li key={q}>
                <button type="button" onClick={() => mark(i)} className={`w-full rounded-md px-2 py-1.5 text-left text-xs break-words transition-[transform,background-color] duration-150 active:scale-[0.98] motion-reduce:transition-none ${read.includes(i) ? "bg-muted text-foreground" : "border border-border text-muted-foreground"}`}>&ldquo;{q}&rdquo;</button>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex gap-1" aria-hidden>
            {qs.map((q, i) => <span key={q} className={`h-1 flex-1 rounded-full transition-colors duration-200 motion-reduce:transition-none ${read.includes(i) ? "bg-primary" : "bg-muted"}`} />)}
          </div>
          <p role="status" className="mt-1 text-xs text-muted-foreground">Read {read.length} of {qs.length}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

const data: Record<string, [string, string]> = {
  "Support response": ["Within 2 days", "Within 4 hours"],
  "Projects": ["3", "Unlimited"],
  "Export": ["CSV", "CSV and JSON"],
};

export default function FaqCompareAnswers() {
  const [col, setCol] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" aria-label="Plan" className="flex gap-1.5">
          {["Free", "Pro"].map((n, i) => (
            <button key={n} role="tab" aria-selected={col === i} onClick={() => setCol(i)} className={`min-h-9 rounded-full border px-4 py-1 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.96] ${col === i ? "border-transparent bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`}>{n}</button>
          ))}
        </div>
        <dl className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {Object.entries(data).map(([k, v]) => (
            <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-3 px-3 py-3 @xl:px-4">
              <dt className="text-sm text-muted-foreground break-words">{k}</dt>
              <dd className="ml-auto text-sm font-medium break-words">{v[col]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

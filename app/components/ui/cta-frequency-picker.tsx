"use client";

import * as React from "react";

const opts = [
  ["Daily", "One short email every morning."],
  ["Weekly", "A single roundup each Monday."],
  ["Monthly", "The best of the month, once."],
];

export default function CtaFrequencyPicker() {
  const [i, setI] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">How often?</p>
          <div role="radiogroup" aria-label="Frequency" className="mt-2 flex flex-wrap gap-2">
            {opts.map((o, k) => (
              <button key={o[0]} type="button" role="radio" aria-checked={i === k} onClick={() => setI(k)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-xs transition-[transform,background-color] duration-150 active:scale-[0.97] motion-reduce:transition-none ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{o[0]}</button>
            ))}
          </div>
          <p key={i} role="status" className="mt-2 text-xs text-muted-foreground break-words animate-in fade-in duration-200 motion-reduce:animate-none">{opts[i][1]}</p>
        </div>
      </div>
    </section>
  );
}

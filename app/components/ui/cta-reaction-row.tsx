"use client";

import * as React from "react";

const opts = ["Love it", "Useful", "Needs work"];

export default function CtaReactionRow() {
  const [pick, setPick] = React.useState<string | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <p className="text-sm font-medium">How was this page?</p>
          <div role="radiogroup" aria-label="Reaction" className="mt-3 flex flex-wrap gap-2">
            {opts.map((o) => (
              <button key={o} type="button" role="radio" aria-checked={pick === o} onClick={() => setPick(o)}
                className={`min-h-9 rounded-full border px-3 py-1.5 text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.95] ${pick === o ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{o}</button>
            ))}
          </div>
          <p role="status" className="mt-2 min-h-4 text-xs text-muted-foreground break-words">{pick ? `Thanks for the feedback: ${pick}.` : ""}</p>
        </div>
      </div>
    </section>
  );
}

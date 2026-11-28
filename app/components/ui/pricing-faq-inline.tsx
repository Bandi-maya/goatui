"use client";

import * as React from "react";

const NOTES = [
  ["Can I change plans?", "Yes, any time. Upgrades apply immediately."],
  ["What happens after the trial?", "You drop to Free unless you pick a plan."],
];

export default function PricingFaqInline() {
  const [i, setI] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-6">
          <p className="text-sm text-muted-foreground">Pro</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">$18<span className="ml-1 text-sm font-normal text-muted-foreground">/ month</span></p>
          <button type="button" className="mt-4 min-h-11 rounded-xl bg-foreground px-5 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Choose Pro</button>
          <div className="mt-4 border-t border-border pt-2">
            {NOTES.map(([q, a], k) => (
              <div key={q}>
                <button type="button" aria-expanded={i === k} onClick={() => setI(i === k ? null : k)} className="flex min-h-11 w-full items-center justify-between gap-2 text-left text-sm">
                  <span>{q}</span>
                  <span aria-hidden className="text-muted-foreground transition-transform duration-200 motion-reduce:transition-none" style={{ transform: i === k ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                <div className="grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none" style={{ gridTemplateRows: i === k ? "1fr" : "0fr", opacity: i === k ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
                  <p className="overflow-hidden text-xs leading-relaxed text-muted-foreground"><span className="block pb-2">{a}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

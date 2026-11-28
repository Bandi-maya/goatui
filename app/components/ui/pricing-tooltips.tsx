"use client";

import * as React from "react";

const FEATURES = [
  ["Projects", "Each project has its own domain, settings and members."],
  ["Analytics", "Page views, referrers and top pages, kept for 12 months."],
  ["Roles", "Owner, editor and viewer. Custom roles on Team."],
];

export default function PricingTooltips() {
  const [open, setOpen] = React.useState<number | null>(null);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-5 @xl:p-6">
          <h2 className="text-lg font-semibold">Pro</h2>
          <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight">$18<span className="ml-1 text-sm font-normal text-muted-foreground">/ month</span></p>
          <ul className="mt-4 divide-y divide-border">
            {FEATURES.map(([n, d], i) => (
              <li key={n} className="py-2.5">
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex min-h-10 w-full items-center justify-between gap-3 text-left text-sm transition-transform duration-150 active:scale-[0.98]"
                >
                  <span>{n}</span>
                  <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full border border-border text-[11px] text-muted-foreground">?</span>
                </button>
                <div className="grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none" style={{ gridTemplateRows: open === i ? "1fr" : "0fr", opacity: open === i ? 1 : 0, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }}>
                  <p className="overflow-hidden text-xs leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

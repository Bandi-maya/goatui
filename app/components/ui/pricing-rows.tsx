"use client";

import * as React from "react";

const PLANS = [
  { id: "free", name: "Free", price: "$0", note: "3 projects, community support" },
  { id: "pro", name: "Pro", price: "$18", note: "Unlimited projects, priority support", tag: "Popular" },
  { id: "team", name: "Team", price: "$48", note: "SSO, audit log, 50 seats" },
];

export default function PricingRows() {
  const [sel, setSel] = React.useState("pro");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="break-words text-balance text-xl font-semibold tracking-tight @sm:text-2xl @xl:text-3xl">Choose a plan</h2>
        <div role="radiogroup" aria-label="Plan" className="mt-4 space-y-2 @xl:mt-6 @xl:space-y-3">
          {PLANS.map((p) => {
            const on = sel === p.id;
            return (
              <label key={p.id} className={`grid min-h-16 cursor-pointer grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 @xl:grid-cols-[auto_1fr_auto] rounded-md border p-3.5 transition-[border-color,background-color,transform] duration-150 active:scale-[0.99] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring @xl:p-4 ${on ? "border-primary bg-secondary" : "border-border bg-card"}`}>
                <input type="radio" name="plan" checked={on} onChange={() => setSel(p.id)} className="size-5 shrink-0 accent-[hsl(var(--primary))]" />
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold">
                    {p.name}
                    {p.tag && <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium text-primary-foreground">{p.tag}</span>}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground @xl:text-sm">{p.note}</span>
                </span>
                <span className="col-start-2 text-lg font-semibold tabular-nums @xl:col-start-auto @xl:text-xl">{p.price}<span className="text-xs font-normal text-muted-foreground">/mo</span></span>
              </label>
            );
          })}
        </div>
        <button type="button" className="mt-4 min-h-11 rounded-xl bg-foreground px-6 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Continue with {PLANS.find((p) => p.id === sel)?.name}</button>
      </div>
    </section>
  );
}

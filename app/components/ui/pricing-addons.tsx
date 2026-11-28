"use client";

import * as React from "react";

const ADDONS = [
  { id: "seats", label: "Extra seats (5)", price: 20 },
  { id: "sso", label: "Single sign-on", price: 35 },
  { id: "support", label: "Priority support", price: 15 },
];
const BASE = 29;

export default function PricingAddons() {
  const [on, setOn] = React.useState<string[]>(["support"]);
  const total = BASE + ADDONS.filter((a) => on.includes(a.id)).reduce((s, a) => s + a.price, 0);
  const toggle = (id: string) => setOn((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <h2 className="text-balance break-words text-xl @sm:text-2xl font-semibold tracking-tight @xl:text-3xl">Build your plan</h2>
        <p className="mt-1.5 text-sm text-muted-foreground">Start at ${BASE} a month, add only what you need.</p>
        <ul className="mt-4 space-y-2 @xl:mt-6">
          {ADDONS.map((a) => {
            const checked = on.includes(a.id);
            return (
              <li key={a.id}>
                <label className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-md border p-3 transition-[border-color,background-color] duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${checked ? "border-primary bg-secondary" : "border-border bg-card"}`}>
                  <input type="checkbox" checked={checked} onChange={() => toggle(a.id)} className="size-5 shrink-0 accent-[hsl(var(--primary))]" />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-3">
                    <span className="text-sm font-medium [overflow-wrap:break-word]">{a.label}</span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground @xl:text-sm">+${a.price}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 @xl:flex-row @xl:items-center @xl:justify-between">
          <p className="flex flex-wrap items-baseline gap-x-1 text-3xl font-semibold tabular-nums tracking-tight">${total}<span className="text-sm font-normal text-muted-foreground">/ month</span></p>
          <button type="button" className="min-h-11 rounded-xl bg-primary px-6 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]">Continue</button>
        </div>
      </div>
    </section>
  );
}

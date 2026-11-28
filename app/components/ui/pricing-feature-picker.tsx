"use client";

import * as React from "react";

const feats = [
  { id: "a", label: "Analytics", price: 5 },
  { id: "b", label: "Backups", price: 3 },
  { id: "c", label: "Custom domain", price: 4 },
];

export default function PricingFeaturePicker() {
  const [on, setOn] = React.useState<string[]>(["a"]);
  const total = 10 + feats.filter((f) => on.includes(f.id)).reduce((s, f) => s + f.price, 0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Build your plan</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Base $10 per month</p>
          <ul className="mt-3 space-y-2">
            {feats.map((f) => (
              <li key={f.id}>
                <label className="flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-border px-2 py-1 text-sm @xl:gap-2 @xl:px-3 transition-[background-color,transform] duration-150 active:scale-[0.98] has-[:checked]:bg-secondary">
                  <input type="checkbox" className="size-4 shrink-0 accent-[hsl(var(--primary))]" checked={on.includes(f.id)}
                    onChange={() => setOn((o) => (o.includes(f.id) ? o.filter((x) => x !== f.id) : [...o, f.id]))} />
                  <span className="min-w-0 flex-1 break-words text-xs @xl:text-sm">{f.label}</span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">+${f.price}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-baseline justify-between gap-2 text-sm">Total <span className="text-xl font-semibold tabular-nums">${total}/mo</span></p>
        </div>
      </div>
    </section>
  );
}

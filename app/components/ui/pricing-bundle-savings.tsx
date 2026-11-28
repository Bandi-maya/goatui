"use client";

import * as React from "react";

const items = [
  { id: "a", n: "Analytics", p: 10 },
  { id: "b", n: "Automation", p: 12 },
  { id: "c", n: "Audit log", p: 8 },
];

export default function PricingBundleSavings() {
  const [sel, setSel] = React.useState<string[]>(["a"]);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const sum = items.filter((i) => sel.includes(i.id)).reduce((s, i) => s + i.p, 0);
  const bundle = sel.length === items.length;
  const total = bundle ? Math.round(sum * 0.8) : sum;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className="space-y-1">
            {items.map((i) => (
              <li key={i.id}>
                <label className="flex min-h-8 cursor-pointer items-start gap-2 text-xs">
                  <input type="checkbox" checked={sel.includes(i.id)} onChange={() => toggle(i.id)} className="mt-0.5 size-4 shrink-0 accent-primary" />
                  <span className="min-w-0 flex-1 break-words">{i.n}</span>
                  <span className="whitespace-nowrap">${i.p}</span>
                </label>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-2 border-t border-border pt-2 text-sm font-semibold whitespace-nowrap">${total} per month</p>
          <p className="text-xs text-muted-foreground break-words">{bundle ? "Bundle saves 20%." : "Pick all three to save 20%."}</p>
        </div>
      </div>
    </section>
  );
}

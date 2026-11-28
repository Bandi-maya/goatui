"use client";

import * as React from "react";

const base = 29;
const extras = [["Priority support", 10], ["Extra storage", 5]] as const;

export default function PricingConfiguratorReset() {
  const [on, setOn] = React.useState<string[]>([]);
  const total = base + extras.filter(([n]) => on.includes(n)).reduce((a, [, p]) => a + p, 0);
  const toggle = (n: string) => setOn((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n]));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <ul className="space-y-2">
            {extras.map(([n, p]) => (
              <li key={n}>
                <button type="button" role="checkbox" aria-checked={on.includes(n)} onClick={() => toggle(n)} className={`min-h-8 max-w-full rounded-lg border px-3 py-1 text-left text-xs break-words transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${on.includes(n) ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n} +${p}</button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap tabular-nums">${total}</p>
          <button type="button" disabled={on.length === 0} onClick={() => setOn([])} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Reset</button>
        </div>
      </div>
    </section>
  );
}

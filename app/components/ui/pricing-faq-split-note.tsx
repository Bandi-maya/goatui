"use client";

import * as React from "react";

const plans = [
  { n: "Free", p: 0, f: ["1 project", "Community help"] },
  { n: "Pro", p: 15, f: ["Unlimited projects", "Email support"] },
];

export default function PricingFaqSplitNote() {
  const [sel, setSel] = React.useState("Pro");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-2xl px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="radiogroup" aria-label="Plan" className="grid grid-cols-1 gap-3 @xl:grid-cols-2">
          {plans.map((x) => (
            <button key={x.n} type="button" role="radio" aria-checked={sel === x.n} onClick={() => setSel(x.n)}
              className={`rounded-md border p-4 text-left transition-[border-color,background-color,transform] duration-150 active:scale-[0.98] ${sel === x.n ? "border-primary bg-secondary" : "border-border bg-card"}`}>
              <span className="block text-sm font-medium">{x.n}</span>
              <span className="mt-1 block text-xl font-semibold tabular-nums">${x.p}<span className="text-xs font-normal text-muted-foreground">/mo</span></span>
              <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                {x.f.map((t) => <li key={t} className="break-words">{t}</li>)}
              </ul>
            </button>
          ))}
        </div>
        <p role="status" className="mt-3 text-xs text-muted-foreground break-words">{sel === "Free" ? "You can upgrade at any time." : "Cancel at any time, no fees."}</p>
      </div>
    </section>
  );
}

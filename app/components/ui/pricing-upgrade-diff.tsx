"use client";

import * as React from "react";

const base = ["3 projects", "Basic support"];
const added = ["Unlimited projects", "Custom domains", "Priority support"];

export default function PricingUpgradeDiff() {
  const [pro, setPro] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <div role="radiogroup" aria-label="Plan" className="flex flex-wrap gap-2">
            {[["Free", false], ["Pro", true]].map(([l, v]) => (
              <button key={String(l)} type="button" role="radio" aria-checked={pro === v} onClick={() => setPro(v as boolean)} className={`min-h-8 whitespace-nowrap rounded-lg border px-3 text-sm transition-[background-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none ${pro === v ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{l as string}</button>
            ))}
          </div>
          <ul className="mt-3 space-y-1">
            {(pro ? added : base).map((x) => (
              <li key={x} className={`text-xs break-words animate-in fade-in duration-200 motion-reduce:animate-none ${pro ? "font-medium text-foreground" : "text-muted-foreground"}`}>{pro ? "+ " : ""}{x}</li>
            ))}
          </ul>
          {pro && <p className="mt-2 text-xs text-muted-foreground break-words">Everything in Free, plus:</p>}
        </div>
      </div>
    </section>
  );
}

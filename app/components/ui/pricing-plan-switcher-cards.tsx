"use client";

import * as React from "react";

const plans = [["Solo", "$9", ["1 seat", "5 projects"]], ["Team", "$29", ["10 seats", "Unlimited projects"]]] as const;

export default function PricingPlanSwitcherCards() {
  const [i, setI] = React.useState(0);
  const [n, price, feats] = plans[i];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex flex-wrap gap-2" role="tablist">
          {plans.map(([name], k) => (
            <button key={name} type="button" role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{name}</button>
          ))}
        </div>
        <div key={i} className="mt-2 rounded-md border border-border bg-card p-3 animate-in fade-in duration-200 motion-reduce:animate-none @xl:p-4">
          <p className="text-sm font-medium">{n}</p>
          <p className="whitespace-nowrap text-2xl font-semibold tabular-nums">{price}<span className="text-xs font-normal text-muted-foreground"> per month</span></p>
          <ul className="mt-1 space-y-0.5 text-xs text-muted-foreground">{feats.map((f) => <li key={f} className="break-words">{f}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

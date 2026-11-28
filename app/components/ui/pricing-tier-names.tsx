"use client";

import * as React from "react";

const tiers = [["Hobby", "$0", "For side projects."], ["Pro", "$20", "For working teams."], ["Business", "$60", "For large teams."]];

export default function PricingTierNames() {
  const [i, setI] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="tablist" className="flex flex-wrap gap-2">
          {tiers.map(([n], k) => (
            <button key={n} type="button" role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`min-h-9 whitespace-nowrap rounded-lg border px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${i === k ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{n}</button>
          ))}
        </div>
        <div role="tabpanel" className="mt-2 rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="whitespace-nowrap text-2xl font-semibold tabular-nums">{tiers[i][1]}<span className="text-xs font-normal text-muted-foreground"> per month</span></p>
          <p className="text-xs text-muted-foreground break-words">{tiers[i][2]}</p>
        </div>
      </div>
    </section>
  );
}

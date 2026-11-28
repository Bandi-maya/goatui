"use client";

import * as React from "react";

const plans: Record<string, { price: number; note: string }> = {
  Starter: { price: 9, note: "For side projects" },
  Growth: { price: 29, note: "For small teams" },
  Scale: { price: 79, note: "For larger teams" },
};

export default function PricingPlanSelect() {
  const [plan, setPlan] = React.useState("Growth");
  const p = plans[plan];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="ps" className="text-xs text-muted-foreground">Plan</label>
          <select id="ps" value={plan} onChange={(e) => setPlan(e.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-border bg-background px-2 text-sm">
            {Object.keys(plans).map((k) => <option key={k}>{k}</option>)}
          </select>
          <p className="mt-3 text-2xl font-semibold tabular-nums">${p.price}<span className="text-xs font-normal text-muted-foreground">/mo</span></p>
          <p className="mt-0.5 text-sm text-muted-foreground break-words">{p.note}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

export default function CtaSelectPlanBar() {
  const [p, setP] = React.useState("Team");
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="plan-bar" className="text-sm font-medium">Choose a plan</label>
          <select id="plan-bar" value={p} onChange={(e) => setP(e.target.value)} className="mt-2 block min-h-9 w-full rounded-lg border border-border bg-background px-2 py-1.5 text-sm">
            {["Starter", "Team", "Scale"].map((n) => <option key={n}>{n}</option>)}
          </select>
          <button type="button" className="mt-2 min-h-9 rounded-lg bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">Start {p}</button>
        </div>
      </div>
    </section>
  );
}

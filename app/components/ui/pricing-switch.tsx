"use client";

import * as React from "react";

export default function PricingSwitch() {
  const [team, setTeam] = React.useState(false);
  const rows = team
    ? [["Seats", "Up to 50"], ["Projects", "Unlimited"], ["Support", "Priority"], ["Price", "$48 / mo"]]
    : [["Seats", "1"], ["Projects", "3"], ["Support", "Community"], ["Price", "Free"]];
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="flex items-center justify-between gap-3 rounded-md border border-border bg-card p-3.5">
          <span id="team-l" className="text-sm font-medium">Team plan</span>
          <button type="button" role="switch" aria-checked={team} aria-labelledby="team-l" onClick={() => setTeam(!team)} className="relative h-7 w-12 shrink-0 rounded-full bg-secondary transition-colors duration-200 aria-checked:bg-primary">
            <span className="absolute left-0.5 top-0.5 size-6 rounded-full bg-card shadow transition-transform duration-200 motion-reduce:transition-none" style={{ transform: team ? "translateX(20px)" : "none", transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }} />
          </button>
        </div>
        <dl className="mt-3 divide-y divide-border rounded-md border border-border bg-card">
          {rows.map(([k, v]) => (
            <div key={k} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 px-3 py-3 @xl:px-3.5">
              <dt className="text-sm text-muted-foreground">{k}</dt>
              <dd className="ml-auto min-w-0 break-words text-right text-sm font-medium tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

const f = ["Unlimited projects", "Custom domains", "Team roles", "Audit log", "Priority support", "Export data"];

export default function PricingFeatureSearch() {
  const [q, setQ] = React.useState("");
  const list = f.filter((x) => x.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="pfs" className="text-sm font-medium break-words">Find a feature</label>
          <input id="pfs" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none" />
          <ul className="mt-2 space-y-1">
            {list.map((x) => (<li key={x} className="text-xs text-muted-foreground break-words">{x}</li>))}
          </ul>
          {list.length === 0 && <p className="mt-2 text-xs text-muted-foreground break-words">No feature matches.</p>}
        </div>
      </div>
    </section>
  );
}

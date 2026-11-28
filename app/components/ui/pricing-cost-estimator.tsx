"use client";

import * as React from "react";

export default function PricingCostEstimator() {
  const [users, setUsers] = React.useState(10);
  const [gb, setGb] = React.useState(2);
  const total = users * 6 + gb * 3;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="space-y-3 rounded-md border border-border bg-card p-3 @xl:p-4">
          <div>
            <label htmlFor="est-u" className="text-sm">Users: <span className="tabular-nums">{users}</span></label>
            <input id="est-u" type="range" min={1} max={50} value={users} onChange={(e) => setUsers(Number(e.target.value))} className="mt-1 block w-full accent-primary" />
          </div>
          <div>
            <label htmlFor="est-g" className="text-sm">Storage: <span className="whitespace-nowrap tabular-nums">{gb} TB</span></label>
            <input id="est-g" type="range" min={1} max={10} value={gb} onChange={(e) => setGb(Number(e.target.value))} className="mt-1 block w-full accent-primary" />
          </div>
          <p className="text-sm">Estimate <span className="whitespace-nowrap text-lg font-semibold tabular-nums">${total}</span> per month</p>
        </div>
      </div>
    </section>
  );
}

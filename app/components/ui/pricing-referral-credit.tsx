"use client";

import * as React from "react";

export default function PricingReferralCredit() {
  const [n, setN] = React.useState(2);
  const price = Math.max(0, 29 - n * 5);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="prc" className="block text-sm font-medium break-words">Friends referred</label>
          <input id="prc" type="range" min={0} max={6} value={n} onChange={(e) => setN(Number(e.target.value))} className="mt-2 block w-full accent-primary" />
          <p className="mt-1 text-xs text-muted-foreground whitespace-nowrap tabular-nums">{n} referred</p>
          <p className="mt-2 text-2xl font-semibold whitespace-nowrap tabular-nums">${price}</p>
          <p className="text-xs text-muted-foreground break-words">{price === 0 ? "Free this month." : `$5 off for each friend.`}</p>
        </div>
      </div>
    </section>
  );
}

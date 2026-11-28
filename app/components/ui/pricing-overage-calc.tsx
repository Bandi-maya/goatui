"use client";

import * as React from "react";

const INCLUDED = 100;
const RATE = 0.2;

export default function PricingOverageCalc() {
  const [u, setU] = React.useState(140);
  const over = Math.max(0, u - INCLUDED);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <label htmlFor="poc" className="block text-sm font-medium break-words">Units used</label>
          <input id="poc" type="number" min={0} inputMode="numeric" value={u} onChange={(e) => setU(Math.max(0, Number(e.target.value) || 0))} className="mt-2 block w-full rounded-md border border-border bg-background px-2 py-1.5 text-sm tabular-nums outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <p className="mt-3 text-2xl font-semibold whitespace-nowrap tabular-nums">${(29 + over * RATE).toFixed(2)}</p>
          <p className="text-xs text-muted-foreground break-words">{over ? `${INCLUDED} included, ${over} extra at $0.20 each.` : `Within the ${INCLUDED} included.`}</p>
        </div>
      </div>
    </section>
  );
}

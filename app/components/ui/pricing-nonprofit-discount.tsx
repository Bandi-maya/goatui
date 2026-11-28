"use client";

import { useState } from "react";

export default function PricingNonprofitDiscount() {
  const [on, setOn] = useState(false);
  const price = on ? 34.3 : 49;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Team plan</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums" aria-live="polite">${price.toFixed(2)}<span className="text-sm font-normal text-muted-foreground"> per month</span></p>
          <label className="mt-3 flex cursor-pointer items-start gap-2 text-sm">
            <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[hsl(var(--primary))]" />
            <span className="break-words">We are a registered nonprofit</span>
          </label>
          <p className="mt-2 h-4 text-xs text-muted-foreground" role="status">{on ? "30% off applied." : ""}</p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

const PRICE = 49;
const CREDIT = 20;

export default function PricingApplyCredits() {
  const [apply, setApply] = useState(false);
  const total = apply ? PRICE - CREDIT : PRICE;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">Team plan</p>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-3xl font-semibold tabular-nums">${total}</span>
            <span className="text-sm text-muted-foreground">first month</span>
          </p>
          <button
            type="button"
            role="switch"
            aria-checked={apply}
            onClick={() => setApply(!apply)}
            className="mt-4 flex w-full items-center justify-between gap-3 rounded-md border border-border px-3 py-2 text-left text-sm transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            <span className="min-w-0 break-words">Use ${CREDIT} credit</span>
            <span className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 motion-reduce:transition-none ${apply ? "bg-primary" : "bg-muted"}`}>
              <span className={`size-4 rounded-full bg-background transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${apply ? "translate-x-4" : ""}`} />
            </span>
          </button>
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">
            {apply ? `$${PRICE} minus $${CREDIT} credit` : "Credit stays on your account"}
          </p>
        </div>
      </div>
    </section>
  );
}

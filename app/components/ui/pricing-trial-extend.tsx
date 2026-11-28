"use client";

import { useState } from "react";

export default function PricingTrialExtend() {
  const [days, setDays] = useState(2);
  const [used, setUsed] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">Pro trial</p>
          <p className="text-2xl font-semibold tabular-nums" aria-live="polite">{days} days left</p>
          <button
            type="button"
            disabled={used}
            onClick={() => { setDays(days + 7); setUsed(true); }}
            className="mt-3 rounded-md border border-border px-3 py-1.5 text-left text-sm transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Extend by 7 days
          </button>
          <p className="mt-2 min-h-5 text-xs text-muted-foreground">{used ? "Extension used. One per account." : "One extension per account"}</p>
        </div>
      </div>
    </section>
  );
}

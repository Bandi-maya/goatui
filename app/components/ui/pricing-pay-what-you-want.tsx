"use client";

import { useState } from "react";

const MIN = 5;

export default function PricingPayWhatYouWant() {
  const [v, setV] = useState("8");
  const n = Number(v);
  const low = !Number.isNaN(n) && n < MIN;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <label htmlFor="pwyw" className="text-sm font-medium">Pay what you want</label>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">$</span>
            <input
              id="pwyw"
              type="number"
              inputMode="numeric"
              min={MIN}
              value={v}
              onChange={(e) => setV(e.target.value)}
              aria-invalid={low}
              className={`w-24 rounded-md border bg-background px-3 py-2 text-sm tabular-nums ${low ? "border-destructive" : "border-border"}`}
            />
          </div>
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">
            {low ? `Minimum is $${MIN}` : "Thanks for supporting us"}
          </p>
          <button
            type="button"
            disabled={low || !v}
            className="mt-2 rounded-md bg-primary px-3 py-1.5 text-left text-sm text-primary-foreground transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] disabled:opacity-50 motion-reduce:transition-none"
          >
            Pay ${v || 0}
          </button>
        </div>
      </div>
    </section>
  );
}

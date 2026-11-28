"use client";

import { useState } from "react";

export default function PricingRenewalReminder() {
  const [on, setOn] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm text-muted-foreground">Pro renews</p>
          <p className="text-lg font-semibold">Dec 12</p>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOn(!on)}
            className="mt-3 flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-md border border-border px-3 py-2 text-left text-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
          >
            <span className="whitespace-nowrap">Remind me</span>
            <span className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 motion-reduce:transition-none ${on ? "bg-primary" : "bg-muted"}`}>
              <span className={`size-4 rounded-full bg-background transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "translate-x-4" : ""}`} />
            </span>
          </button>
          <p className="mt-2 min-h-5 text-xs text-muted-foreground" aria-live="polite">{on ? "We will email you 7 days before, on Dec 5" : "No reminder set"}</p>
        </div>
      </div>
    </section>
  );
}

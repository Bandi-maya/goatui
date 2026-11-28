"use client";

import { useState } from "react";

export default function PricingUnlimitedSwitch() {
  const [on, setOn] = useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">Projects</p>
          <p className="mt-1 text-2xl font-semibold" aria-live="polite">{on ? "Unlimited" : "10"}</p>
          <button type="button" role="switch" aria-checked={on} onClick={() => setOn(!on)} className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-left text-sm active:scale-[0.97] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none">
            <span className="whitespace-nowrap">Go unlimited</span>
            <span className={`flex h-5 w-9 shrink-0 items-center rounded-md border border-border px-0.5 transition-colors duration-200 motion-reduce:transition-none ${on ? "bg-primary" : "bg-muted"}`}>
              <span className={`size-4 rounded-sm bg-background transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${on ? "translate-x-4" : ""}`} />
            </span>
          </button>
          <p className="mt-2 text-xs text-muted-foreground">{on ? "Adds $15 per month." : "Included in your plan."}</p>
        </div>
      </div>
    </section>
  );
}

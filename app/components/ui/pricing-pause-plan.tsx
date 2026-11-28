"use client";

import * as React from "react";

export default function PricingPausePlan() {
  const [paused, setPaused] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium">Pro plan</p>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{paused ? "Paused. No charge until you resume." : "Active. Next bill on Dec 12."}</p>
          <button type="button" onClick={() => setPaused(!paused)} className="mt-2 min-h-8 whitespace-nowrap rounded-lg border border-border px-3 text-xs transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">{paused ? "Resume plan" : "Pause plan"}</button>
        </div>
      </div>
    </section>
  );
}

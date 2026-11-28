"use client";

import * as React from "react";

export default function CtaUpgradeNudge() {
  const [hide, setHide] = React.useState(false);
  if (hide) return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6"><button type="button" onClick={() => setHide(false)} className="min-h-9 rounded-lg border border-border px-3 py-1.5 text-xs transition-transform duration-150 active:scale-[0.96]">Show nudge</button></div>
    </section>
  );
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div role="status" className="rounded-md border border-border bg-secondary p-3">
          <p className="text-sm break-words">You have used 9 of 10 projects.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <a href="#" onClick={(e) => e.preventDefault()} className="inline-flex min-h-9 items-center rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.96]">Upgrade</a>
            <button type="button" onClick={() => setHide(true)} className="min-h-9 rounded-lg px-3 py-1.5 text-xs text-muted-foreground transition-[background-color,transform] duration-150 hover:bg-background active:scale-[0.96]">Later</button>
          </div>
        </div>
      </div>
    </section>
  );
}

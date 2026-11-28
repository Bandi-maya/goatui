"use client";

import * as React from "react";

export default function CtaComingSoon() {
  const [on, setOn] = React.useState(false);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium">Coming soon</span>
          <p className="mt-2 text-sm font-medium break-words">Dashboard templates</p>
          <p className="mt-0.5 text-xs text-muted-foreground break-words">Full page layouts built from these parts.</p>
          <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 active:scale-[0.97]">{on ? "You will be notified" : "Notify me"}</button>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";

const steps = ["Account", "Team", "Launch"];

export default function CtaProgressSteps() {
  const [n, setN] = React.useState(0);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-sm px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4">
          <ol className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === n ? "step" : undefined} className={i <= n ? "font-medium text-foreground" : "text-muted-foreground"}>{i + 1}. {s}</li>
            ))}
          </ol>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-secondary">
            <div className="h-full bg-primary transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none" style={{ width: `${((n + 1) / steps.length) * 100}%` }} />
          </div>
          <button type="button" onClick={() => setN((n + 1) % steps.length)} className="mt-3 min-h-10 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform duration-150 active:scale-[0.97]">{n === steps.length - 1 ? "Start over" : "Next step"}</button>
        </div>
      </div>
    </section>
  );
}

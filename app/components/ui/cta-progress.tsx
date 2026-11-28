"use client";

import * as React from "react";

const STEPS = ["Pick a component", "Copy the code", "Paste into your app"];

export default function CtaProgress() {
  const [done, setDone] = React.useState(1);
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-4 @xl:p-5">
          <p className="text-sm font-medium">{done} of {STEPS.length} done</p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary" role="progressbar" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={done}>
            <div className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(done / STEPS.length) * 100}%`, transitionTimingFunction: "cubic-bezier(0.23,1,0.32,1)" }} />
          </div>
          <ul className="mt-3 space-y-1">
            {STEPS.map((s, i) => (
              <li key={s}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                  <input type="checkbox" checked={i < done} onChange={() => setDone(i < done ? i : i + 1)} className="size-5 shrink-0 accent-[hsl(var(--primary))]" />
                  <span className={i < done ? "text-muted-foreground line-through" : ""}>{s}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

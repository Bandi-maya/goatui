"use client";

import * as React from "react";

const tips = ["Add your logo", "Invite a teammate", "Publish your page"];

export default function CtaStepHint() {
  const [done, setDone] = React.useState<boolean[]>([false, false, false]);
  const n = done.filter(Boolean).length;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium tabular-nums">{n} of 3 done</p>
          <ul className="mt-2 space-y-1">
            {tips.map((t, i) => (
              <li key={t}>
                <label className="flex min-h-9 items-center gap-2 text-sm">
                  <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((v, k) => (k === i ? !v : v)))} className="size-4 shrink-0 accent-primary" />
                  <span className={`break-words ${done[i] ? "text-muted-foreground line-through" : ""}`}>{t}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

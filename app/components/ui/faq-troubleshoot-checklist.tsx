"use client";

import * as React from "react";

const steps = ["Restart the app", "Check your network", "Update to latest"];

export default function FaqTroubleshootChecklist() {
  const [done, setDone] = React.useState<string[]>([]);
  const toggle = (s: string) => setDone((d) => (d.includes(s) ? d.filter((x) => x !== s) : [...d, s]));
  const all = done.length === steps.length;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium break-words">It will not load. What now?</p>
          <ul className="mt-1 space-y-1">
            {steps.map((s) => (
              <li key={s}>
                <label className="flex min-h-8 cursor-pointer items-start gap-2 text-xs">
                  <input type="checkbox" checked={done.includes(s)} onChange={() => toggle(s)} className="mt-0.5 size-4 shrink-0 accent-primary" />
                  <span className={`break-words ${done.includes(s) ? "text-muted-foreground line-through" : ""}`}>{s}</span>
                </label>
              </li>
            ))}
          </ul>
          <p role="status" className="mt-1 text-xs text-muted-foreground break-words">{all ? "All done. Still stuck? Contact us." : `${done.length} of ${steps.length} done`}</p>
        </div>
      </div>
    </section>
  );
}

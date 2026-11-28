"use client";

import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Tick02Icon } from "@hugeicons/core-free-icons";

const steps = ["Verify email", "Add a project", "Invite a teammate"];

export default function CtaChecklistProgress() {
  const [done, setDone] = React.useState<string[]>([]);
  const toggle = (s: string) => setDone((d) => (d.includes(s) ? d.filter((x) => x !== s) : [...d, s]));
  const all = done.length === steps.length;
  return (
    <section className="@container w-full text-foreground">
      <div className="mx-auto max-w-md px-3 py-6 @xl:px-6 @xl:py-10">
        <div className="rounded-md border border-border bg-card p-3 @xl:p-4">
          <p className="text-sm font-medium whitespace-nowrap tabular-nums">{done.length} of {steps.length} done</p>
          <ul className="mt-2 space-y-1">
            {steps.map((s) => {
              const on = done.includes(s);
              return (
                <li key={s}>
                  <button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(s)} className="flex min-h-8 w-full items-center gap-2 text-left text-xs transition-transform duration-150 active:scale-[0.98] motion-reduce:transition-none">
                    <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-150 motion-reduce:transition-none ${on ? "border-transparent bg-primary text-primary-foreground" : "border-border"}`}>{on && <HugeiconsIcon icon={Tick02Icon} size={12} />}</span>
                    <span className={`break-words ${on ? "text-muted-foreground line-through" : ""}`}>{s}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <button type="button" disabled={!all} className="mt-2 min-h-8 whitespace-nowrap rounded-lg bg-primary px-3 text-sm text-primary-foreground transition-[opacity,transform] duration-150 active:scale-[0.97] disabled:opacity-40 disabled:active:scale-100 motion-reduce:transition-none">Continue</button>
        </div>
      </div>
    </section>
  );
}

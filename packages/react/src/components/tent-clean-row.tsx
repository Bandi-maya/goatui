"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentCleanStep {
  id: string;
  /** Step as written, for example Dry the fly. */
  label: string;
}

export interface TentCleanRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cleaning steps before the return. */
  steps: TentCleanStep[];
  /** Controlled ids of the steps done. */
  done?: string[];
  /** Initial ids of the steps done when uncontrolled. */
  defaultDone?: string[];
  /** Called with the ids done when one changes. */
  onDoneChange?: (ids: string[]) => void;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A return cleaning row. Each step as a checkbox button with a tick when done and a dashed outline when not, and a line in words (2 of 4 steps done, or All steps done). Controlled or uncontrolled. Steps are props from the desk, nothing is checked for the user. */
const TentCleanRow = React.forwardRef<HTMLDivElement, TentCleanRowProps>(({ steps, done, defaultDone, onDoneChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultDone ?? []);
  const cur = done ?? inner;
  const flip = (id: string) => { const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (done === undefined) setInner(next); onDoneChange?.(next); };
  const n = steps.filter((s) => cur.includes(s.id)).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="group" aria-label="Return cleaning" className="flex flex-col gap-2">
        {steps.map((s) => { const on = cur.includes(s.id); return (
          <button key={s.id} type="button" role="checkbox" aria-checked={on} onClick={() => flip(s.id)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-dashed border-border")}>
            <span className="text-sm font-semibold text-foreground">{s.label}</span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{on ? <><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>Done</> : "To do"}</span>
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{steps.length > 0 && n === steps.length ? "All steps done" : `${n} of ${plural(steps.length, "step")} done`}</p>
    </div>
  );
});
TentCleanRow.displayName = "TentCleanRow";

export { TentCleanRow };

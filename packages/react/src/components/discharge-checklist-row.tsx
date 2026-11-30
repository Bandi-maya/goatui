"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DischargeItem {
  /** Stable id. */
  id: string;
  /** Task text, for example Pharmacy bag collected. */
  label: string;
}

export interface DischargeChecklistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Tasks to finish. */
  items: DischargeItem[];
  /** Controlled ids of finished tasks. */
  checked?: string[];
  /** Initial finished ids when uncontrolled. */
  defaultChecked?: string[];
  /** Called with the finished ids. */
  onCheckedChange?: (ids: string[]) => void;
}

/** A discharge checklist row. A checkbox per task with a tick, a count in words (3 of 5 done) with a bar, and a line that says Ready to go home once every task is done. Controlled or uncontrolled. */
const DischargeChecklistRow = React.forwardRef<HTMLDivElement, DischargeChecklistRowProps>(({ items, checked, defaultChecked = [], onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultChecked);
  const cur = checked ?? inner;
  const flip = (id: string) => { const n = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]; if (checked === undefined) setInner(n); onCheckedChange?.(n); };
  const done = items.filter((i) => cur.includes(i.id)).length;
  const all = done === items.length && items.length > 0;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", all ? "border-foreground" : "border-border", className)} {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="text-sm font-semibold text-foreground">Discharge checklist</p><p className="text-xs font-semibold text-foreground">{done} of {items.length} done</p></div>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={done} aria-label="Tasks done" className="mt-1.5 h-2 overflow-hidden rounded-md bg-muted"><div className="h-full rounded-md bg-foreground transition-[width] duration-200 ease-out" style={{ width: `${items.length ? (done / items.length) * 100 : 0}%` }} /></div>
      <ul className="mt-2 space-y-1">
        {items.map((i) => {
          const on = cur.includes(i.id);
          return (
            <li key={i.id}>
              <button type="button" role="checkbox" aria-checked={on} onClick={() => flip(i.id)} className="flex min-h-10 w-full items-center gap-2 rounded-md px-1.5 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", on && "bg-foreground text-background")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
                <span className={cn("min-w-0 flex-1 break-words text-sm text-foreground", on && "line-through opacity-70")}>{i.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {all && <p role="status" className="mt-1 text-xs font-semibold text-foreground">Ready to go home</p>}
    </div>
  );
});
DischargeChecklistRow.displayName = "DischargeChecklistRow";

export { DischargeChecklistRow };

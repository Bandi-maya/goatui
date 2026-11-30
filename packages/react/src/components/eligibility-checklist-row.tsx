"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EligibilityItem {
  /** Stable id. */
  id: string;
  /** Question as a statement the donor confirms. */
  label: string;
}

export interface EligibilityChecklistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Statements the donor confirms. */
  items: EligibilityItem[];
  /** Controlled confirmed ids. */
  checked?: string[];
  /** Initial confirmed ids when uncontrolled. */
  defaultChecked?: string[];
  /** Called with the confirmed ids when one changes. */
  onCheckedChange?: (ids: string[]) => void;
}

/** An eligibility checklist row. One checkbox per statement, a count in words (2 of 5 confirmed) with a bar, and a line that says Checklist complete once every statement is confirmed. A fixed line says the nurse makes the final call. Controlled or uncontrolled. */
const EligibilityChecklistRow = React.forwardRef<HTMLDivElement, EligibilityChecklistRowProps>(({ items, checked, defaultChecked = [], onCheckedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<string[]>(defaultChecked);
  const ids = checked ?? inner;
  const toggle = (id: string) => { const n = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]; if (checked === undefined) setInner(n); onCheckedChange?.(n); };
  const done = items.length > 0 && items.every((i) => ids.includes(i.id));
  const pct = Math.round((items.filter((i) => ids.includes(i.id)).length / Math.max(1, items.length)) * 100);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", done ? "border-success" : "border-border", className)} {...props}>
      <ul className="flex flex-col gap-1.5">
        {items.map((i) => { const on = ids.includes(i.id); return (
          <li key={i.id}><button type="button" role="checkbox" aria-checked={on} onClick={() => toggle(i.id)} className="flex min-h-10 w-full items-center gap-2.5 rounded-md border-2 border-border px-2 py-1.5 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            <span className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2", on ? "border-success bg-success text-background" : "border-foreground")}>{on && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 break-words text-sm text-foreground">{i.label}</span>
          </button></li>
        ); })}
      </ul>
      <div role="progressbar" aria-label="Statements confirmed" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} className="mt-2 h-2 overflow-hidden rounded-md bg-muted"><div className={cn("h-full rounded-md transition-[width] duration-200 ease-out", done ? "bg-success" : "bg-primary")} style={{ width: `${pct}%` }} /></div>
      <p role="status" className="mt-1.5 text-xs font-semibold text-foreground">{done ? "Checklist complete" : `${items.filter((i) => ids.includes(i.id)).length} of ${items.length} confirmed`}</p>
      <p className="text-xs text-muted-foreground">The nurse makes the final call on the day.</p>
    </div>
  );
});
EligibilityChecklistRow.displayName = "EligibilityChecklistRow";

export { EligibilityChecklistRow };

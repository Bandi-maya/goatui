"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarrePlaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Number of places along the barre. */
  places: number;
  /** Place numbers already taken, from 1. */
  taken?: number[];
  /** Controlled place number. */
  selected?: number;
  /** Initial place number when uncontrolled. */
  defaultSelected?: number;
  /** Called with the place number when the choice changes. */
  onSelectedChange?: (place: number) => void;
}


/** A barre place row. A radio group of numbered places along the barre. Taken places show a cross, are disabled and dashed, and arrow keys skip them. The line says which place is chosen and how many are free (Place 4, 5 of 12 free, Class full, Pick a place). Places and taken ones are props from the desk. */
const BarrePlaceRow = React.forwardRef<HTMLDivElement, BarrePlaceRowProps>(({ places, taken = [], selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const all = Array.from({ length: Math.max(0, places) }, (_, i) => i + 1);
  const open = all.filter((p) => !taken.includes(p));
  const [inner, setInner] = React.useState<number | undefined>(defaultSelected);
  const cur = selected ?? inner;
  const pick = (p: number) => { if (selected === undefined) setInner(p); onSelectedChange?.(p); };
  const onKey = (e: React.KeyboardEvent, oi: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const p = open[(oi + step + open.length) % open.length];
    pick(p);
    (e.currentTarget.parentElement?.querySelector(`[data-place="${p}"]`) as HTMLElement | null)?.focus();
  };
  const free = open.length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Barre place" className="grid grid-cols-6 gap-1">
        {all.map((p) => { const ok = !taken.includes(p); const oi = open.indexOf(p); const on = ok && p === cur; return (
          <button key={p} type="button" role="radio" aria-checked={on} aria-disabled={!ok} aria-label={ok ? `Place ${p}` : `Place ${p}, taken`} disabled={!ok} data-place={p} tabIndex={on || (cur === undefined && oi === 0) ? 0 : -1} onClick={() => pick(p)} onKeyDown={(e) => onKey(e, oi)} className={cn("flex min-h-10 items-center justify-center rounded-md border-2 bg-card text-sm font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 gap-1", on ? "border-primary" : "border-border", !ok && "border-dashed")}>{ok ? p : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg>}</button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{free === 0 ? "Class full" : cur !== undefined && !taken.includes(cur) ? `Place ${cur}, ${free} of ${places} free` : `Pick a place, ${free} of ${places} free`}</p>
    </div>
  );
});
BarrePlaceRow.displayName = "BarrePlaceRow";

export { BarrePlaceRow };

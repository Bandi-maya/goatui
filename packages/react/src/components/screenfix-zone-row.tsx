"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScreenfixZoneRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Controlled indexes of the marked zones, from 0 to 11. */
  marked?: number[];
  /** Initial marked zones when uncontrolled. */
  defaultMarked?: number[];
  /** Called with the marked zones when one changes. */
  onMarkedChange?: (zones: number[]) => void;
}


/** A screen damage map row. A phone outline split into twelve zones, each a checkbox button that shows a cross when marked and a dashed outline when not, and a line in words (3 of 12 zones marked, or No zones marked). Controlled or uncontrolled. Marks are chosen at the counter, nothing is judged. */
const ScreenfixZoneRow = React.forwardRef<HTMLDivElement, ScreenfixZoneRowProps>(({ marked, defaultMarked, onMarkedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<number[]>(defaultMarked ?? []);
  const cur = marked ?? inner;
  const flip = (i: number) => { const next = cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]; if (marked === undefined) setInner(next); onMarkedChange?.(next); };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="group" aria-label="Screen zones" className="grid w-40 grid-cols-3 gap-1 rounded-md border-2 border-foreground bg-card p-1">
        {Array.from({ length: 12 }, (_, i) => { const on = cur.includes(i); return (
          <button key={i} type="button" role="checkbox" aria-checked={on} aria-label={`Zone ${i + 1}`} onClick={() => flip(i)} className={cn("flex h-10 items-center justify-center rounded-md border-2 text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-dashed border-border")}>{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}</button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur.length === 0 ? "No zones marked" : `${cur.length} of 12 zones marked`}</p>
    </div>
  );
});
ScreenfixZoneRow.displayName = "ScreenfixZoneRow";

export { ScreenfixZoneRow };

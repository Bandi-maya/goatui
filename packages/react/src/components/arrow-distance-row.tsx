"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowDistanceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Target distances on offer, in metres, nearest first. */
  distances: number[];
  /** Controlled selected distance. */
  selected?: number;
  /** Initial selected distance when uncontrolled. */
  defaultSelected?: number;
  /** Called with the distance when the choice changes. */
  onSelectedChange?: (metres: number) => void;
}

/** A target distance row. A radio group of distances in metres, each with a short line from the shooting line to a target whose position follows the distance against the farthest on offer, and the distance in words (30 m). Selected in words with a mark, arrow keys move the choice. Distances are props, nothing is advised. */
const ArrowDistanceRow = React.forwardRef<HTMLDivElement, ArrowDistanceRowProps>(({ distances, selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<number | undefined>(defaultSelected);
  const cur = selected ?? inner;
  const pick = (d: number) => { if (selected === undefined) setInner(d); onSelectedChange?.(d); };
  const max = Math.max(...distances, 1);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const d = distances[(i + step + distances.length) % distances.length];
    pick(d);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${d}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Target distance" className="flex flex-col gap-2">
        {distances.map((d, i) => { const on = d === cur; const x = 6 + (d / max) * 88; return (
          <button key={d} type="button" role="radio" aria-checked={on} data-id={d} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(d)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 w-full flex-wrap items-center justify-between gap-x-3 rounded-md border-2 bg-card p-3 text-left transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60", on ? "border-primary" : "border-border")}>
            <span className="text-sm font-semibold text-foreground">{d} m</span>
            <svg aria-hidden viewBox="0 0 100 16" className="h-4 w-32 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 2v12" strokeWidth="2.5" /><path d={`M4 8H${x - 6}`} strokeDasharray="2 2" /><circle cx={x} cy="8" r="6" /><circle cx={x} cy="8" r="2.5" fill="currentColor" /></svg>
            {on && <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground"><svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> Selected</span>}
          </button>); })}
      </div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur === undefined ? "Pick a distance" : `Target at ${cur} m`}</p>
    </div>
  );
});
ArrowDistanceRow.displayName = "ArrowDistanceRow";

export { ArrowDistanceRow };

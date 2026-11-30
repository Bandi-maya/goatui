"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ArrowDrawRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Draw weights on offer, in the unit below, lowest first. */
  weights: number[];
  /** Unit as written, for example lb. */
  unit?: string;
  /** Controlled selected weight. */
  selected?: number;
  /** Initial selected weight when uncontrolled. */
  defaultSelected?: number;
  /** Called with the weight when the choice changes. */
  onSelectedChange?: (weight: number) => void;
}

/** A bow draw weight row. A radio group of draw weights as buttons in a grid, a ruler under them filled up to the chosen weight against the highest on offer, and the choice in words (Draw weight 24 lb). Arrow keys move the choice. Weights are props, nothing is advised or fitted. */
const ArrowDrawRow = React.forwardRef<HTMLDivElement, ArrowDrawRowProps>(({ weights, unit = "lb", selected, defaultSelected, onSelectedChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState<number | undefined>(defaultSelected);
  const cur = selected ?? inner;
  const pick = (w: number) => { if (selected === undefined) setInner(w); onSelectedChange?.(w); };
  const max = Math.max(...weights, 1);
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const w = weights[(i + step + weights.length) % weights.length];
    pick(w);
    (e.currentTarget.parentElement?.querySelector(`[data-id="${w}"]`) as HTMLElement | null)?.focus();
  };
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <div role="radiogroup" aria-label="Draw weight" className="grid grid-cols-4 gap-2">
        {weights.map((w, i) => { const on = w === cur; return (
          <button key={w} type="button" role="radio" aria-checked={on} data-id={w} tabIndex={on || (cur === undefined && i === 0) ? 0 : -1} onClick={() => pick(w)} onKeyDown={(e) => onKey(e, i)} className={cn("flex min-h-10 flex-col items-center justify-center rounded-md border-2 bg-card p-2 text-center transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", on ? "border-primary" : "border-border")}>
            <span className="text-sm font-semibold text-foreground">{w}</span>
            <span className="inline-flex items-center gap-1 text-xs text-foreground">{on ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : unit}</span>
          </button>); })}
      </div>
      <div aria-hidden className="mt-2 h-2 w-full rounded-md border-2 border-foreground bg-card"><div className="h-full rounded-md bg-foreground" style={{ width: `${cur === undefined ? 0 : Math.min(100, (cur / max) * 100)}%` }} /></div>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{cur === undefined ? "Pick a draw weight" : `Draw weight ${cur} ${unit}`}</p>
    </div>
  );
});
ArrowDrawRow.displayName = "ArrowDrawRow";

export { ArrowDrawRow };

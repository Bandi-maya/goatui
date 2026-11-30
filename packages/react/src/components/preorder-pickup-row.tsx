"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PreorderOption {
  id: string;
  /** Market day, for example Saturday 16 Mar. */
  day: string;
  /** Pickup window text. */
  window: string;
  /** Order deadline text, for example Order by Fri 6 pm. */
  cutoff: string;
  /** Whether the day is full. */
  full?: boolean;
}

export interface PreorderPickupRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "title"> {
  options: readonly PreorderOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
}

/** A pre-order pickup row. A radio group of market days, each with its pickup window and order deadline in words. Full days are disabled and say Full. Arrow keys move between days. */
const PreorderPickupRow = React.forwardRef<HTMLDivElement, PreorderPickupRowProps>(({ options, value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultValue);
  const v = value ?? inner;
  const pick = (id: string) => { if (value === undefined) setInner(id); onValueChange?.(id); };
  const key = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const open = options.map((o, k) => ({ o, k })).filter((x) => !x.o.full);
    const at = open.findIndex((x) => x.k === i);
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d || at < 0) return;
    e.preventDefault();
    pick(open[(at + d + open.length) % open.length].o.id);
  };
  return (
    <div ref={ref} role="radiogroup" aria-label="Pickup day" className={cn("flex w-full max-w-md flex-col gap-2", className)} {...props}>
      {options.map((o, i) => {
        const on = v === o.id;
        return (
          <button key={o.id} type="button" role="radio" aria-checked={on} tabIndex={on || (!v && i === 0) ? 0 : -1} disabled={o.full} onClick={() => pick(o.id)} onKeyDown={(e) => key(e, i)} className={cn("flex min-h-14 w-full items-center gap-3 rounded-md border-2 px-3 py-2 text-left transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed", on ? "border-foreground bg-card" : o.full ? "border-dashed border-border text-muted-foreground" : "border-border bg-card hover:bg-muted")}>
            <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-foreground", on && "bg-foreground text-background")}>{on && <svg viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
            <span className="min-w-0 flex-1">
              <span className={cn("block text-sm font-semibold", o.full && "line-through")}>{o.day}</span>
              <span className="block text-xs tabular-nums">{o.window}</span>
            </span>
            <span className="text-right text-xs font-semibold">{o.full ? "Full" : o.cutoff}</span>
          </button>
        );
      })}
    </div>
  );
});
PreorderPickupRow.displayName = "PreorderPickupRow";

export { PreorderPickupRow };

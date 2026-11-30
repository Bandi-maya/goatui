"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface DurationChipsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Choices in minutes. */
  options?: number[];
  /** Controlled value in minutes. */
  value?: number;
  defaultValue?: number;
  onValueChange?: (minutes: number) => void;
}

/** Format minutes as "45 min", "1 hr" or "1 hr 30 min". */
export function formatMinutes(m: number) { const h = Math.floor(m / 60), r = m % 60; return h ? h + " hr" + (r ? " " + r + " min" : "") : r + " min"; }

/** Duration choices as rounded chips. Arrow keys move and select, and labels read as "1 hr 30 min". */
const DurationChips = React.forwardRef<HTMLDivElement, DurationChipsProps>(({ options = [15, 30, 45, 60, 90], value, defaultValue, onValueChange, className, ...props }, ref) => {
  const [v, setV] = useControllable<number>(value, defaultValue ?? options[0], onValueChange);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: React.KeyboardEvent, i: number) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const n = (i + d + options.length) % options.length; setV(options[n]); refs.current[n]?.focus(); };
  return (
    <div ref={ref} role="radiogroup" aria-label="Duration" className={cn("flex max-w-full flex-wrap gap-2", className)} {...props}>
      {options.map((m, i) => <button key={m} ref={(el) => { refs.current[i] = el; }} type="button" role="radio" aria-checked={v === m} tabIndex={v === m ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => setV(m)} className={cn("inline-flex h-11 items-center rounded-full border px-4 text-sm font-medium tabular-nums transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", v === m ? "border-transparent bg-primary text-primary-foreground" : "border-border text-foreground [@media(hover:hover)]:hover:bg-muted")}>{formatMinutes(m)}</button>)}
    </div>
  );
});
DurationChips.displayName = "DurationChips";

export { DurationChips };

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { useControllable } from "../lib/use-controllable";

export interface AvailabilityDay { id: string; /** "Mon" */ weekday: string; /** "24" */ date: string; /** Open slots that day. */ open: number }

export interface WeekAvailabilityStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  days: AvailabilityDay[];
  /** Controlled selected day id. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
}

/** A week at a glance: each day shows how many slots are open and a small fill bar. Full days are disabled. Scrolls inside itself on narrow screens. */
const WeekAvailabilityStrip = React.forwardRef<HTMLDivElement, WeekAvailabilityStripProps>(({ days, value, defaultValue = null, onValueChange, className, ...props }, ref) => {
  const [sel, setSel] = useControllable<string | null>(value, defaultValue, (v) => v && onValueChange?.(v));
  const max = Math.max(...days.map((d) => d.open), 1);
  return (
    <div ref={ref} role="radiogroup" aria-label="Choose a day" className={cn("flex w-[34rem] max-w-full gap-2 overflow-x-auto p-1", className)} {...props}>
      {days.map((d) => (
        <button key={d.id} type="button" role="radio" aria-checked={sel === d.id} disabled={d.open === 0} aria-label={d.weekday + " " + d.date + ", " + (d.open ? d.open + " open" : "full")} onClick={() => setSel(d.id)} className={cn("flex min-h-[5rem] w-[4.25rem] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full border px-1 transition-[color,background-color,transform] duration-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none", sel === d.id ? "border-transparent bg-primary text-primary-foreground" : d.open ? "border-border text-foreground [@media(hover:hover)]:hover:bg-muted" : "border-transparent text-muted-foreground/50")}>
          <span className="text-xs">{d.weekday}</span><span className="text-lg font-semibold leading-5 tabular-nums">{d.date}</span>
          <span aria-hidden className="mt-1 h-1 w-6 overflow-hidden rounded-full bg-current/20"><span className="block h-full rounded-full bg-current" style={{ width: (d.open / max) * 100 + "%" }} /></span>
          <span className="text-[11px] tabular-nums opacity-80">{d.open ? d.open + " open" : "Full"}</span>
        </button>
      ))}
    </div>
  );
});
WeekAvailabilityStrip.displayName = "WeekAvailabilityStrip";

export { WeekAvailabilityStrip };

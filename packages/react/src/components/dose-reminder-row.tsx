"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DoseReminderRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Medicine name and strength text. */
  medicine: string;
  /** Planned time text, for example 8:00 am. */
  time: string;
  /** How to take it, for example With breakfast. */
  how: string;
  /** Minutes until the planned time. Zero or negative means due or late. Supplied by the parent. */
  minutesUntil: number;
  /** Controlled taken state. */
  taken?: boolean;
  /** Initial taken state when uncontrolled. */
  defaultTaken?: boolean;
  /** Called when the taken state changes. */
  onTakenChange?: (taken: boolean) => void;
}

/** A dose time reminder row. Time, medicine and how to take it, a state in words (Taken, Due now, Late by 20 min, In 45 min) and a toggle button. The parent keeps the clock. Controlled or uncontrolled. */
const DoseReminderRow = React.forwardRef<HTMLDivElement, DoseReminderRowProps>(({ medicine, time, how, minutesUntil, taken, defaultTaken = false, onTakenChange, className, ...props }, ref) => {
  const [inner, setInner] = React.useState(defaultTaken);
  const done = taken ?? inner;
  const flip = () => { const n = !done; if (taken === undefined) setInner(n); onTakenChange?.(n); };
  const late = !done && minutesUntil < 0, due = !done && minutesUntil === 0;
  const word = done ? "Taken" : late ? `Late by ${-minutesUntil} min` : due ? "Due now" : `In ${minutesUntil} min`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", late ? "border-foreground" : due ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <p className="min-w-[4.5rem] shrink-0 whitespace-nowrap text-sm font-bold tabular-nums text-foreground">{time}</p>
      <div className="min-w-[8rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{medicine}</p>
        <p className="text-xs text-muted-foreground">{how}</p>
        <p role="status" className={cn("mt-1 inline-flex items-center gap-1 whitespace-nowrap rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", done ? "border-border bg-muted text-foreground" : late ? "border-foreground bg-foreground text-background" : due ? "border-dashed border-foreground text-foreground" : "border-border text-foreground")}>{done && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
      </div>
      <button type="button" aria-pressed={done} onClick={flip} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">{done ? "Taken, undo" : "Mark as taken"}</button>
    </div>
  );
});
DoseReminderRow.displayName = "DoseReminderRow";

export { DoseReminderRow };

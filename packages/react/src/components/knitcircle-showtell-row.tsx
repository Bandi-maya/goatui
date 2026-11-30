"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KnitcircleShowtellRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Show-and-tell slots in order with whether each is shown. */
  slots: KnitcircleSlot[];
}

export interface KnitcircleSlot {
  id: string;
  /** Name as written. */
  label: string;
  /** True when the slot has been shown. */
  shown: boolean;
}

/** A show-and-tell row. A numbered square for each slot with the name, solid with a tick when shown and an outline with the word waiting when not, and a line in words (Showtell 2 of 4 shown). States are props from the desk, nothing is advised. */
const KnitcircleShowtellRow = React.forwardRef<HTMLDivElement, KnitcircleShowtellRowProps>(({ slots, className, ...props }, ref) => {
  const n = slots.filter((s) => s.shown).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-col gap-1.5">{slots.map((s, i) => (<li key={s.id} className="flex items-center gap-2 text-xs font-bold text-foreground"><span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-foreground", s.shown ? "bg-foreground text-background" : "bg-card")}>{s.shown ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : i + 1}</span><span>{s.label}</span><span className="ml-auto font-semibold">{s.shown ? "shown" : "waiting"}</span></li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{slots.length === 0 ? "Showtell none listed" : `Showtell ${n} of ${slots.length} shown`}</p>
    </div>
  );
});
KnitcircleShowtellRow.displayName = "KnitcircleShowtellRow";

export { KnitcircleShowtellRow };

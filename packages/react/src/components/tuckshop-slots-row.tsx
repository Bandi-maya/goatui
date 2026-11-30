"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TuckshopSlotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Break slots of the day. */
  slots: TuckshopSlot[];
}

export interface TuckshopSlot {
  id: string;
  /** Slot as written. */
  label: string;
  /** True when the counter is open. */
  open: boolean;
}

/** A break slots row. A joined strip with a cell for each slot, the word open on a solid cell and the word shut with a ring on a dashed one, and a line in words (Slots 3 listed, 2 open, 1 shut). States are props from the desk, nothing is advised. */
const TuckshopSlotsRow = React.forwardRef<HTMLDivElement, TuckshopSlotsRowProps>(({ slots, className, ...props }, ref) => {
  const o = slots.filter((s) => s.open).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-2">{slots.map((s) => (<li key={s.id} className={cn("flex min-w-20 flex-col gap-0.5 rounded-md border-2 border-foreground px-2 py-1 text-xs font-bold", s.open ? "bg-foreground text-background" : "border-dashed text-foreground")}><span>{s.label}</span><span className="flex items-center gap-1">{s.open ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4"><circle cx="10" cy="10" r="6" /></svg>}{s.open ? "open" : "shut"}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{slots.length === 0 ? "Slots none listed" : `Slots ${slots.length} listed, ${o} open, ${slots.length - o} shut`}</p>
    </div>
  );
});
TuckshopSlotsRow.displayName = "TuckshopSlotsRow";

export { TuckshopSlotsRow };

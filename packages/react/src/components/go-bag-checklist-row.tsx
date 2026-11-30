"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface GoBagChecklistRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  note?: string;
  packed?: boolean;
  onPackedChange?: (packed: boolean) => void;
}

/** Go bag checklist row: one item for the emergency bag with a packed toggle. */
export const GoBagChecklistRow = React.forwardRef<HTMLDivElement, GoBagChecklistRowProps>(function GoBagChecklistRow(
  { className, item = "Three days of prescription medicine", note = "Check expiry dates each spring", packed = false, onPackedChange, ...props }, ref
) {
  const [on, setOn] = React.useState(packed);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm font-medium", on ? "text-muted-foreground line-through" : "text-foreground")}>{item}</p>
        <p className="break-words text-xs text-muted-foreground">{note}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onPackedChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Packed" : "Pack"}</button>
    </div>
  );
});

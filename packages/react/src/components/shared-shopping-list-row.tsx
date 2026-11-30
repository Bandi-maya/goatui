"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface SharedShoppingListRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item?: string;
  quantity?: string;
  requestedBy?: string;
  initial?: boolean;
  onBoughtChange?: (value: boolean) => void;
}

/** Shared shopping list row: an item on the house list with quantity and who asked for it, with a button to mark it bought. */
export const SharedShoppingListRow = React.forwardRef<HTMLDivElement, SharedShoppingListRowProps>(function SharedShoppingListRow(
  { className, item = "Dishwasher tablets", quantity = "One box of 60", requestedBy = "Asked by Kavya", initial = false, onBoughtChange, ...props }, ref
) {
  const [on, setOn] = React.useState(initial);
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{item}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{quantity}</p>
        <p className="break-words text-xs text-muted-foreground">{requestedBy}</p>
      </div>
      <button type="button" aria-pressed={on} onClick={() => { setOn(!on); onBoughtChange?.(!on); }} className={cn("shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none", on ? "border-success/40 bg-success/10 text-success" : "border-border bg-background text-foreground", FOCUS_RING)}>{on ? "Bought" : "Needed"}</button>
    </div>
  );
});

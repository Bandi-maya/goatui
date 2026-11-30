"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EquipmentCheckoutRowProps extends Omit<React.HTMLAttributes<HTMLLIElement>, "onChange"> {
  item: string;
  /** Asset tag text. */
  tag?: string;
  /** Who has it. Leave out when available. */
  heldBy?: string;
  /** Due date text when held. */
  dueOn?: string;
  overdue?: boolean;
  onCheckOut?: () => void;
  onReturn?: () => void;
}

const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** A piece of shared kit. Name and asset tag, then a state in words: Available, Out with a name and due date, or Overdue with an exclamation mark and bold text. The button fits the state, Check out or Return. */
const EquipmentCheckoutRow = React.forwardRef<HTMLLIElement, EquipmentCheckoutRowProps>(({ item, tag, heldBy, dueOn, overdue, onCheckOut, onReturn, className, ...props }, ref) => {
  const out = !!heldBy;
  return (
    <li ref={ref} className={cn("flex w-full max-w-md items-center gap-3 rounded-md border bg-card p-3", overdue ? "border-2 border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{item}{tag && <span className="ml-2 text-xs font-normal tabular-nums text-muted-foreground">{tag}</span>}</p>
        <p className={cn("text-xs", overdue ? "font-semibold text-foreground" : "text-muted-foreground")}>{overdue && <span aria-hidden className="mr-1 rounded-md bg-foreground px-1 text-background">!</span>}{out ? `${overdue ? "Overdue, " : "Out with "}${heldBy}${dueOn ? `, due ${dueOn}` : ""}` : "Available"}</p>
      </div>
      {!out && onCheckOut && <button type="button" aria-label={`Check out ${item}`} onClick={onCheckOut} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground bg-foreground px-3 text-sm font-semibold text-background", focus)}>Check out</button>}
      {out && onReturn && <button type="button" aria-label={`Return ${item}`} onClick={onReturn} className={cn("min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground", focus)}>Return</button>}
    </li>
  );
});
EquipmentCheckoutRow.displayName = "EquipmentCheckoutRow";

export { EquipmentCheckoutRow };

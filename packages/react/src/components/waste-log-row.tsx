"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type WasteReason = "spoiled" | "overcooked" | "dropped" | "returned" | "prep-trim";

export interface WasteLogRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item: string;
  /** Quantity text, for example 1.2 kg. */
  qty: string;
  reason: WasteReason;
  /** Cost text, for example 6.80. */
  cost: string;
  /** Who logged it and when. */
  by?: string;
  currency?: string;
  onUndo?: () => void;
}

const R: Record<WasteReason, string> = { spoiled: "Spoiled", overcooked: "Overcooked", dropped: "Dropped", returned: "Returned by guest", "prep-trim": "Prep trim" };

/** A food waste log row. The item and quantity, the reason in words, the cost, who logged it, and an Undo button. */
const WasteLogRow = React.forwardRef<HTMLDivElement, WasteLogRowProps>(({ item, qty, reason, cost, by, currency = "$", onUndo, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-center gap-3 border-b border-border py-2", className)} {...props}>
    <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-foreground">{item}, {qty}</p><p className="truncate text-xs text-muted-foreground">{R[reason]}{by ? `, ${by}` : ""}</p></div>
    <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{currency}{cost}</p>
    {onUndo && <button type="button" onClick={onUndo} aria-label={`Undo ${item}`} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-sm font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Undo</button>}
  </div>
));
WasteLogRow.displayName = "WasteLogRow";

export { WasteLogRow };

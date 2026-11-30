"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface KitchenTicketItem {
  id: string;
  qty: number;
  name: string;
  /** Prep notes, e.g. "no onion". */
  notes?: string;
}

export interface KitchenTicketCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  orderNumber?: string;
  /** e.g. "Table 12" or "Takeaway". */
  table?: string;
  elapsedMinutes?: number;
  items?: KitchenTicketItem[];
  urgent?: boolean;
  onBump?: () => void;
}

/** Kitchen ticket card: order items with elapsed time and a bump (done) action. */
export const KitchenTicketCard = React.forwardRef<HTMLDivElement, KitchenTicketCardProps>(function KitchenTicketCard(
  { className, orderNumber, table, elapsedMinutes, items = [], urgent = false, onBump, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-xl border bg-card p-4 text-card-foreground", urgent ? "border-destructive" : "border-border", className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-bold text-foreground">
          {orderNumber && <span className="tabular-nums">#{orderNumber}</span>}
          {table && <span className="ml-2 font-medium text-muted-foreground">{table}</span>}
        </p>
        {elapsedMinutes != null && (
          <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums", urgent ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground")}>
            {elapsedMinutes} min
          </span>
        )}
      </div>
      <ul className="mt-2.5 space-y-1.5 border-t border-border pt-2.5">
        {items.map((it) => (
          <li key={it.id} className="text-sm">
            <span className="mr-1.5 font-semibold tabular-nums text-foreground">{it.qty}x</span>
            <span className="text-foreground">{it.name}</span>
            {it.notes && <p className="ml-7 text-xs text-muted-foreground">{it.notes}</p>}
          </li>
        ))}
      </ul>
      {onBump && (
        <button
          type="button"
          onClick={onBump}
          className={cn("mt-3 w-full rounded-md bg-success px-3 py-1.5 text-sm font-medium text-success-foreground transition-transform duration-150 ease-out active:scale-[0.98] motion-reduce:transition-none", FOCUS_RING)}
        >
          Bump
        </button>
      )}
    </div>
  );
});

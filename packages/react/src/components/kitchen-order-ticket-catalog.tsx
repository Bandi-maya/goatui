"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ClockIcon } from "../lib/icons";

export interface TicketItemCatalog {
  id: string;
  qty: number;
  name: string;
  note?: string;
}

const DEFAULT_ITEMS: TicketItemCatalog[] = [
  { id: "i1", qty: 2, name: "Paneer tikka masala", note: "less spicy" },
  { id: "i2", qty: 1, name: "Butter naan" },
  { id: "i3", qty: 1, name: "Jeera rice" },
];

/** Kitchen order ticket with an elapsed timer and a bump (done) action. */
export interface KitchenOrderTicketPropsCatalog
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onBump"> {
  orderNumber?: string;
  table?: string;
  items?: TicketItemCatalog[];
  elapsedMinutes?: number;
  lateAfterMinutes?: number;
  onBump?: () => void;
}

export const KitchenOrderTicketCatalog = React.forwardRef<HTMLDivElement, KitchenOrderTicketPropsCatalog>(
  function KitchenOrderTicketCatalog(
    {
      className,
      orderNumber = "A-142",
      table = "Table 7",
      items = DEFAULT_ITEMS,
      elapsedMinutes = 9,
      lateAfterMinutes = 15,
      onBump,
      ...props
    },
    ref
  ) {
    const late = elapsedMinutes >= lateAfterMinutes;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          late ? "border-destructive/40" : "border-border",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-foreground tabular-nums">#{orderNumber}</p>
            <p className="text-xs text-muted-foreground">{table}</p>
          </div>
          <span
            role="timer"
            aria-label={`Elapsed ${elapsedMinutes} minutes`}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
              late ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success"
            )}
          >
            <ClockIcon className="h-3 w-3" aria-hidden="true" />
            {elapsedMinutes} min
          </span>
        </div>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-1.5">
          {items.map((i) => (
            <li key={i.id} className="flex items-baseline gap-2 text-sm">
              <span className="shrink-0 font-semibold text-foreground tabular-nums">{i.qty}x</span>
              <span className="min-w-0 text-foreground">
                {i.name}
                {i.note && (
                  <span className="block text-xs text-warning">{i.note}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onBump}
          className="mt-3 w-full rounded-md border border-primary bg-primary px-3 py-2 text-sm font-medium text-primary-foreground"
        >
          Bump (mark done)
        </button>
      </div>
    );
  }
);

export default KitchenOrderTicketCatalog;

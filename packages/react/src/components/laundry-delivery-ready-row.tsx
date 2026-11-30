"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface LaundryDeliveryReadyRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Order reference. */
  order: string;
  /** Items ready. */
  items: number;
  /** Delivery address or point. */
  address: string;
  /** Delivery window text, when one is booked. */
  window?: string;
  /** Called when Book delivery is pressed. Shows while no window is booked. */
  onBook?: () => void;
}

/** A ready for delivery row. Order, item count and address, the state in words (Ready, no delivery booked or Delivery booked, Tue 18:00 to 20:00) with a frame from the warning and success tokens, and a Book delivery button while none is booked. */
const LaundryDeliveryReadyRow = React.forwardRef<HTMLDivElement, LaundryDeliveryReadyRowProps>(({ order, items, address, window: win, onBook, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", win ? "border-success" : "border-warning", className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground"><span className="font-mono">{order}</span>, {items} {items === 1 ? "item" : "items"}</p><p className="text-xs text-muted-foreground">{address}</p><p role="status" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{win && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{win ? `Delivery booked, ${win}` : "Ready, no delivery booked"}</p></div>
    {!win && onBook && <button type="button" onClick={onBook} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Book delivery</button>}
  </div>
));
LaundryDeliveryReadyRow.displayName = "LaundryDeliveryReadyRow";

export { LaundryDeliveryReadyRow };

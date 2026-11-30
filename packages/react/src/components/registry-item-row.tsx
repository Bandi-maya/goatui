"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RegistryItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  item: string;
  /** Price text. */
  price: string;
  /** How many the couple want. */
  wanted: number;
  /** How many are already gifted. */
  gifted: number;
  /** Called when Mark as gifted is pressed. */
  onGift?: () => void;
}

/** A gift registry item row. The item and price, one box per wanted piece (solid when gifted), a count in words (2 of 4 gifted, or All gifted) and a Mark as gifted button that switches off once all are taken. */
const RegistryItemRow = React.forwardRef<HTMLDivElement, RegistryItemRowProps>(({ item, price, wanted, gifted, onGift, className, ...props }, ref) => {
  const done = gifted >= wanted;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border p-3", done ? "border-dashed border-foreground" : "border-border", "bg-card", className)} {...props}>
      <div className="min-w-[9rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{item}</p>
        <p className="text-xs tabular-nums text-muted-foreground">{price} each</p>
        <div className="mt-1 flex flex-col items-start gap-1">
          <span aria-hidden className="flex gap-1">{Array.from({ length: Math.min(wanted, 8) }, (_, i) => <span key={i} className={cn("h-3 w-3 rounded-sm border-2 border-foreground", i < gifted && "bg-foreground")} />)}</span>
          <span role="status" className="text-xs font-semibold text-foreground">{done ? "All gifted" : `${gifted} of ${wanted} gifted`}</span>
        </div>
      </div>
      <button type="button" disabled={done} onClick={onGift} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-dashed disabled:border-border disabled:text-muted-foreground disabled:hover:bg-transparent">Mark as gifted</button>
    </div>
  );
});
RegistryItemRow.displayName = "RegistryItemRow";

export { RegistryItemRow };

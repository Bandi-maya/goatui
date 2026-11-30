"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AquariumshopStampsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stamps on the loyalty card. */
  stamps: number;
  /** Stamps on a full card. Defaults to 10. */
  card?: number;
}


/** A loyalty card row. A round for each stamp space, solid with a tick when stamped and an outline when empty, and a line in words (Stamps 7 of 10). Counts are props from the counter, display only, nothing is advised. */
const AquariumshopStampsRow = React.forwardRef<HTMLDivElement, AquariumshopStampsRowProps>(({ stamps, card = 10, className, ...props }, ref) => {
  const total = Math.min(card, 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground", i < stamps ? "bg-foreground text-background" : "bg-card")}>{i < stamps ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Stamps ${stamps} of ${card}`}</p>
    </div>
  );
});
AquariumshopStampsRow.displayName = "AquariumshopStampsRow";

export { AquariumshopStampsRow };

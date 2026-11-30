"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BakerycounterStampsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stamps on the loyalty card. */
  stamps: number;
  /** Stamps the card holds. Defaults to 10. */
  card?: number;
}


/** A loyalty stamps row. A box for each place on the card, ticked and solid when stamped and dashed when not, and a line in words (Stamps 7 of 10). The card size is a prop from the desk, nothing is advised. */
const BakerycounterStampsRow = React.forwardRef<HTMLDivElement, BakerycounterStampsRowProps>(({ stamps, card = 10, className, ...props }, ref) => {
  const n = Math.min(stamps, card);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(card, 20) }, (_, i) => (<span key={i} className={cn("flex h-8 w-8 items-center justify-center rounded-md border-2 border-foreground", i < n ? "bg-foreground text-background" : "border-dashed text-foreground")}>{i < n ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</span>))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{n >= card ? `Stamps card full at ${card}` : `Stamps ${n} of ${card}`}</p>
    </div>
  );
});
BakerycounterStampsRow.displayName = "BakerycounterStampsRow";

export { BakerycounterStampsRow };

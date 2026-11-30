"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PawprintStampsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Stamps on the card. */
  stamps: number;
  /** Stamps the card holds. */
  card: number;
}


/** A loyalty card row. A round stamp for each place on the card, solid with a paw dot for one given and an outline for one left, and a line in words (Stamps 7 of 10). Counts are props from the desk, display only, nothing is advised. */
const PawprintStampsRow = React.forwardRef<HTMLDivElement, PawprintStampsRowProps>(({ stamps, card, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(card, 20) }, (_, i) => (<li key={i} className={cn("flex h-7 w-7 items-center justify-center rounded-full border-2 border-foreground", i < stamps ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < stamps ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : null}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Stamps ${stamps} of ${card}`}</p>
    </div>
  );
});
PawprintStampsRow.displayName = "PawprintStampsRow";

export { PawprintStampsRow };

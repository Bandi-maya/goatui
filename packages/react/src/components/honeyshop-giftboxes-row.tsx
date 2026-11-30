"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface HoneyshopGiftboxesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gift boxes packed. */
  packed: number;
  /** Gift boxes ordered. */
  ordered: number;
}


/** A gift boxes row. A box outline for each ordered gift box with a tick and a solid fill when packed, and a line in words (Giftboxes 5 of 8 packed). Counts are props from the counter, display only, nothing is advised. */
const HoneyshopGiftboxesRow = React.forwardRef<HTMLDivElement, HoneyshopGiftboxesRowProps>(({ packed, ordered, className, ...props }, ref) => {
  const total = Math.min(ordered, 24);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ol aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: total }, (_, i) => (<li key={i} className={cn("flex h-8 w-10 items-center justify-center rounded-md border-2 border-foreground", i < packed ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < packed ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg> : null}</li>))}</ol>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Giftboxes ${packed} of ${ordered} packed`}</p>
    </div>
  );
});
HoneyshopGiftboxesRow.displayName = "HoneyshopGiftboxesRow";

export { HoneyshopGiftboxesRow };

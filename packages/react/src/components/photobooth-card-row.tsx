"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothCardRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Gigabytes used on the card. */
  used: number;
  /** Gigabytes the card holds. */
  total: number;
}


/** A storage card row. A bar filled to the gigabytes used with the free amount at the right, and a line in words (Card 48 of 128 GB used, 80 GB free). Sizes are props from the desk, nothing is advised. */
const PhotoboothCardRow = React.forwardRef<HTMLDivElement, PhotoboothCardRowProps>(({ used, total, className, ...props }, ref) => {
  const pct = Math.min(100, Math.max(0, (used / (total || 1)) * 100));
  const free = Math.max(0, Math.round((total - used) * 10) / 10);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="h-4 flex-1 overflow-hidden rounded-md border-2 border-foreground"><span className="block h-full bg-foreground" style={{ width: `${pct}%` }} /></span>
        <span className="shrink-0">{`${free} GB free`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Card ${used} of ${total} GB used, ${free} GB free`}</p>
    </div>
  );
});
PhotoboothCardRow.displayName = "PhotoboothCardRow";

export { PhotoboothCardRow };

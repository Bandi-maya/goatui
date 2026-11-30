"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface KeykioskEngraveRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Characters in the engraving. */
  used: number;
  /** Characters the line takes. */
  limit: number;
}


/** An engraving line row. A plate with a cell for each character the line takes up to twenty-four, solid for each one used, and a line in words (Engrave 12 of 20 characters). The limit is a prop from the desk, nothing is advised. */
const KeykioskEngraveRow = React.forwardRef<HTMLDivElement, KeykioskEngraveRowProps>(({ used, limit, className, ...props }, ref) => {
  const u = Math.min(used, limit);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex flex-wrap gap-0.5 rounded-md border-2 border-foreground p-1.5">{Array.from({ length: Math.min(limit, 24) }, (_, i) => (<span key={i} className={cn("h-5 w-2 rounded-md border-2 border-foreground", i < u ? "bg-foreground" : "bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{used > limit ? `Engrave ${used} characters, ${used - limit} past the ${limit} limit` : used === limit ? `Engrave full at ${limit} characters` : `Engrave ${used} of ${limit} characters`}</p>
    </div>
  );
});
KeykioskEngraveRow.displayName = "KeykioskEngraveRow";

export { KeykioskEngraveRow };

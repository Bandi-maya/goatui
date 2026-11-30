"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SewfixQueueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Machines ahead of this one. */
  ahead: number;
  /** Machines in the queue, this one included. */
  inQueue: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A repair queue row. One cell per machine in the queue with a filled cell for each one ahead and a ringed cell for this one, and a line in words (3 machines ahead of yours, 7 in the queue, or Yours is next, 7 in the queue). Counts are props from the bench, nothing is advised. */
const SewfixQueueRow = React.forwardRef<HTMLDivElement, SewfixQueueRowProps>(({ ahead, inQueue, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{Array.from({ length: inQueue }, (_, i) => (<span key={i} className={cn("h-5 flex-1 rounded-md border-2 border-foreground", i < ahead ? "bg-foreground" : i === ahead ? "border-4 bg-card" : "border-dashed bg-card")} />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{ahead === 0 ? `Yours is next, ${inQueue} in the queue` : `${plural(ahead, "machine")} ahead of yours, ${inQueue} in the queue`}</p>
    </div>
  );
});
SewfixQueueRow.displayName = "SewfixQueueRow";

export { SewfixQueueRow };

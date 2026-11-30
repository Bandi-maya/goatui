"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BouldergymSendsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Sends logged today. */
  sends: number;
  /** Attempts logged today. */
  attempts: number;
}


/** A sends row. A bar filled to sends out of attempts with both numbers over it, and a line in words (Sends 12 of 30 attempts). Counts are props from the desk, display only, nothing is advised. */
const BouldergymSendsRow = React.forwardRef<HTMLDivElement, BouldergymSendsRowProps>(({ sends, attempts, className, ...props }, ref) => {
  const max = Math.max(1, attempts, sends);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-2 text-xs font-bold tabular-nums text-foreground">
        <span className="h-4 flex-1 rounded-md border-2 border-foreground"><span className="block h-full rounded-sm bg-foreground" style={{ width: `${(sends / max) * 100}%` }} /></span>
        <span className="shrink-0">{`${sends}/${attempts}`}</span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sends ${sends} of ${attempts} attempts`}</p>
    </div>
  );
});
BouldergymSendsRow.displayName = "BouldergymSendsRow";

export { BouldergymSendsRow };

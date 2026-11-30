"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RefillDueRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Medicine name and strength text. */
  medicine: string;
  /** Days until the refill is due. Zero is today and negative is overdue. Supplied by the parent. */
  daysUntil: number;
  /** Refills left on the prescription. */
  refillsLeft: number;
  /** Called when Request refill is pressed. */
  onRequest?: () => void;
}

/** A refill due date row. The medicine, a due state in words (Overdue by 2 days, Due today, Due in 5 days) with a solid, dashed or plain frame, the refills left in words and a Request refill button, or a line to ask the doctor when none are left. */
const RefillDueRow = React.forwardRef<HTMLDivElement, RefillDueRowProps>(({ medicine, daysUntil, refillsLeft, onRequest, className, ...props }, ref) => {
  const late = daysUntil < 0, today = daysUntil === 0;
  const word = late ? `Overdue by ${-daysUntil} ${-daysUntil === 1 ? "day" : "days"}` : today ? "Due today" : `Due in ${daysUntil} ${daysUntil === 1 ? "day" : "days"}`;
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", late ? "border-foreground" : today ? "border-dashed border-foreground" : "border-border", className)} {...props}>
      <div className="min-w-[10rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{medicine}</p>
        <p role="status" className={cn("mt-1 inline-flex items-center gap-1 rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", late ? "border-foreground bg-foreground text-background" : today ? "border-dashed border-foreground text-foreground" : "border-border bg-muted text-foreground")}>{word}</p>
        <p className="mt-1 text-xs text-muted-foreground">{refillsLeft > 0 ? `${refillsLeft} ${refillsLeft === 1 ? "refill" : "refills"} left` : "No refills left, ask your doctor"}</p>
      </div>
      {refillsLeft > 0 && <button type="button" onClick={onRequest} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Request refill</button>}
    </div>
  );
});
RefillDueRow.displayName = "RefillDueRow";

export { RefillDueRow };

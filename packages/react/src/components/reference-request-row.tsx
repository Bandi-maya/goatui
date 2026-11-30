"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ReferenceRequestRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  referee?: string;
  relation?: string;
  received?: boolean;
  onRemind?: () => void;
}

/** Reference request row: a landlord or employer reference, requested or received. */
export const ReferenceRequestRow = React.forwardRef<HTMLDivElement, ReferenceRequestRowProps>(function ReferenceRequestRow(
  { className, referee = "Sunita Kapoor", relation = "Previous landlord", received = false, onRemind, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{referee}</p>
        <p className="break-words text-xs text-muted-foreground">{relation}</p>
      </div>
      {received ? (
        <span className="shrink-0 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">Received</span>
      ) : (
        <button type="button" onClick={onRemind} className={cn("shrink-0 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary hover:bg-primary/15", FOCUS_RING)}>
          Send reminder
        </button>
      )}
    </div>
  );
});

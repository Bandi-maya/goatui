"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface ViewingSlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onSelect"> {
  listing?: string;
  when?: string;
  agent?: string;
  confirmed?: boolean;
  onConfirm?: () => void;
}

/** Viewing slot row: a proposed viewing time with the agent and a confirm action. */
export const ViewingSlotRow = React.forwardRef<HTMLDivElement, ViewingSlotRowProps>(function ViewingSlotRow(
  { className, listing = "14B, Lakeview Residency", when = "Sat, 6 Dec, 11:30 AM", agent = "Meera Nair, Lakeview Realty", confirmed = false, onConfirm, ...props },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{when}</p>
        <p className="break-words text-xs text-muted-foreground">{listing} · with {agent}</p>
      </div>
      <button
        type="button"
        onClick={onConfirm}
        disabled={confirmed}
        aria-pressed={confirmed}
        className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-medium", confirmed ? "cursor-default bg-success/10 text-success" : "bg-primary/10 text-primary hover:bg-primary/15", FOCUS_RING)}
      >
        {confirmed ? "Confirmed" : "Confirm"}
      </button>
    </div>
  );
});

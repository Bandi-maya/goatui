"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface MaterialsListRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  title?: string;
  amount?: string;
  have?: boolean;
  onToggle?: (have: boolean) => void;
}

/** Materials list row: supply with have / need state. */
export const MaterialsListRow = React.forwardRef<HTMLDivElement, MaterialsListRowProps>(function MaterialsListRow(
  { className, title = "Cotton yarn, 4-ply", amount = "3 skeins", have = false, onToggle, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <button
        type="button"
        role="checkbox"
        aria-checked={have}
        aria-label={have ? `Mark ${title} as needed` : `Mark ${title} as on hand`}
        onClick={() => onToggle?.(!have)}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-out motion-reduce:transition-none",
          have ? "border-success bg-success/10 text-success" : "border-input bg-background",
          FOCUS_RING
        )}
      >
        {have && <TickIcon size={11} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm text-foreground">{title}</p>
        <p className="break-words text-xs text-muted-foreground">{amount}</p>
      </div>
      <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", have ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>
        {have ? "Have it" : "Need to buy"}
      </span>
    </div>
  );
});

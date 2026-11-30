"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BoardColumnHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string;
  count?: number;
  /** Work-in-progress limit; count over it turns warning. */
  wipLimit?: number;
  onAdd?: () => void;
}

/** Kanban board column header with count, WIP limit and add. */
export const BoardColumnHeader = React.forwardRef<HTMLDivElement, BoardColumnHeaderProps>(function BoardColumnHeader(
  { className, title = "In progress", count = 4, wipLimit = 3, onAdd, ...props }, ref
) {
  const over = wipLimit !== undefined && count > wipLimit;
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-2 rounded-t-xl border-b border-border bg-muted/40 px-3 py-2", className)} {...props}>
      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground">{title}</span>
      <span
        aria-label={over ? `${count} cards, over the WIP limit of ${wipLimit}` : `${count} cards`}
        className={cn(
          "rounded-full px-2 py-0.5 text-[11px] font-medium tabular-nums",
          over ? "bg-warning/15 text-warning" : "bg-muted text-muted-foreground"
        )}
      >
        {count}
        {wipLimit !== undefined ? `/${wipLimit}` : ""}
      </span>
      {onAdd && (
        <button type="button" aria-label={`Add card to ${title}`} onClick={onAdd} className={cn("flex size-6 items-center justify-center rounded-md text-muted-foreground hover:text-foreground", FOCUS_RING)}>
          <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </div>
  );
});

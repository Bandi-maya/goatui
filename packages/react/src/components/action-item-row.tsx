"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
import { InitialsAvatar } from "../lib/select-shared";

export interface ActionItemRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  title?: string;
  owner?: string;
  /** Preformatted due date, e.g. "Fri 5". */
  dueDate?: string;
  done?: boolean;
  onToggle?: (done: boolean) => void;
  /** Where the note came from, e.g. "Weekly sync". */
  source?: string;
}

/** Meeting note action item row: checkbox, owner avatar and due date. */
export const ActionItemRow = React.forwardRef<HTMLDivElement, ActionItemRowProps>(function ActionItemRow(
  { className, title = "Send the pricing doc to Priya", owner = "Bandi Maya", dueDate = "Fri 5", done = false, onToggle, source, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 rounded-lg px-2 py-2", className)} {...props}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={title}
        onClick={() => onToggle?.(!done)}
        className={cn(
          "flex size-4 shrink-0 items-center justify-center rounded border",
          done ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background",
          FOCUS_RING
        )}
      >
        {done && (
          <svg viewBox="0 0 24 24" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
      <span className="min-w-0 flex-1">
        <span className={cn("block break-words text-sm", done ? "text-muted-foreground line-through" : "text-foreground")}>{title}</span>
        {source && <span className="block text-[11px] text-muted-foreground">{source}</span>}
      </span>
      {dueDate && <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{dueDate}</span>}
      {owner && <InitialsAvatar name={owner} size={20} />}
    </div>
  );
});

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface BlockerAgeChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onResolve"> {
  reason?: string;
  /** Days the item has been blocked. */
  days?: number;
  onUnblock?: () => void;
}

const toneFor = (days: number) =>
  days >= 7 ? "border-destructive/40 bg-destructive/10 text-destructive"
    : days >= 3 ? "border-warning/40 bg-warning/10 text-warning"
    : "border-border bg-muted text-muted-foreground";

/** Blocker age chip: days blocked with aging tone and an unblock action. */
export const BlockerAgeChip = React.forwardRef<HTMLSpanElement, BlockerAgeChipProps>(function BlockerAgeChip(
  { className, reason = "Waiting on API keys", days = 5, onUnblock, ...props }, ref
) {
  return (
    <span
      ref={ref}
      className={cn("inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", toneFor(days), className)}
      {...props}
    >
      <span className="size-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />
      <span className="min-w-0 break-words">{reason}</span>
      <span className="shrink-0 tabular-nums">{days}d</span>
      {onUnblock && (
        <button
          type="button"
          onClick={onUnblock}
          aria-label={`Unblock: ${reason}`}
          className={cn("ml-0.5 shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-semibold hover:underline", FOCUS_RING)}
        >
          Unblock
        </button>
      )}
    </span>
  );
});

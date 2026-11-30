"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Weekly recurring discussion thread card. */
export interface WeeklyThreadCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onOpen"> {
  title?: string;
  community?: string;
  commentCount?: number;
  activeLabel?: string;
  onOpen?: () => void;
}

export const WeeklyThreadCard = React.forwardRef<HTMLDivElement, WeeklyThreadCardProps>(
  function WeeklyThreadCard(
    {
      className,
      title = "What did you cook this week?",
      community = "r/chennaifoodies",
      commentCount = 214,
      activeLabel = "active now",
      onOpen,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-success">
            Weekly thread
          </span>
          <span className="text-[11px] text-muted-foreground">{activeLabel}</span>
        </div>
        <h4 className="mt-2 font-serif text-lg text-foreground">{title}</h4>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground tabular-nums">
            {community} · {commentCount.toLocaleString("en-IN")} comments
          </span>
          <button
            type="button"
            onClick={onOpen}
            className="rounded-md border border-primary bg-transparent px-3 py-1.5 text-xs font-medium text-primary"
          >
            Join in
          </button>
        </div>
      </div>
    );
  }
);

export default WeeklyThreadCard;

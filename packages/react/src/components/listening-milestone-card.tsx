"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Milestone celebration for total listening time. */
export interface ListeningMilestoneCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onShare"> {
  hours?: number;
  show?: string;
  periodLabel?: string;
  onShare?: () => void;
}

export const ListeningMilestoneCard = React.forwardRef<HTMLDivElement, ListeningMilestoneCardProps>(
  function ListeningMilestoneCard(
    {
      className,
      hours = 500,
      show = "Builder's Diary",
      periodLabel = "since Jan 2024",
      onShare,
      ...props
    },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 text-center shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success/10"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-success">
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </span>
        <p className="mt-2 font-serif text-2xl text-foreground tabular-nums">
          {hours.toLocaleString("en-IN")} hours
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          with {show} · {periodLabel}
        </p>
        <button
          type="button"
          onClick={onShare}
          className="mt-3 rounded-md border border-border bg-transparent px-3 py-1.5 text-xs font-medium text-foreground"
        >
          Share the milestone
        </button>
      </div>
    );
  }
);

export default ListeningMilestoneCard;

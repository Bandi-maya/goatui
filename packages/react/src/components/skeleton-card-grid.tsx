"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StBone } from "./states-shared";

export interface SkeletonCardGridProps extends React.HTMLAttributes<HTMLDivElement> {
  cards?: number;
  columns?: 2 | 3 | 4;
  /** Include a media bone at the top of each card. */
  withMedia?: boolean;
}

const COLS: Record<number, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const SkeletonCardGrid = React.forwardRef<HTMLDivElement, SkeletonCardGridProps>(
  ({ cards = 6, columns = 3, withMedia = true, className, ...props }, ref) => (
    <div
      ref={ref}
      role="status"
      aria-label="Loading cards"
      className={cn("grid gap-4", COLS[columns] ?? COLS[3], className)}
      {...props}
    >
      {Array.from({ length: Math.max(1, cards) }).map((_, i) => (
        <div key={i} data-testid="skeleton-card" className="rounded-xl border border-border bg-card p-3">
          {withMedia ? <StBone className="mb-3 h-24 w-full" /> : null}
          <StBone className="mb-2 h-4 w-3/5" />
          <StBone className="h-3 w-full" />
          <StBone className="mt-1.5 h-3 w-4/5" />
        </div>
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  ),
);
SkeletonCardGrid.displayName = "SkeletonCardGrid";
export { SkeletonCardGrid };

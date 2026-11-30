"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { StBone } from "./states-shared";

export interface SkeletonTextBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of body lines. */
  lines?: number;
  /** Render a heading bone above the body lines. */
  heading?: boolean;
  /** Width of the last line as a fraction, for a natural ragged end. */
  lastLineWidth?: number;
}

const SkeletonTextBlock = React.forwardRef<HTMLDivElement, SkeletonTextBlockProps>(
  ({ lines = 4, heading = false, lastLineWidth = 0.6, className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label="Loading text" className={cn("flex flex-col gap-2", className)} {...props}>
      {heading ? <StBone className="h-5 w-2/5" /> : null}
      {Array.from({ length: Math.max(1, lines) }).map((_, i) => (
        <StBone
          key={i}
          className="h-3.5"
          style={{ width: i === lines - 1 ? `${Math.round(lastLineWidth * 100)}%` : "100%" }}
        />
      ))}
      <span className="sr-only">Loading...</span>
    </div>
  ),
);
SkeletonTextBlock.displayName = "SkeletonTextBlock";
export { SkeletonTextBlock };

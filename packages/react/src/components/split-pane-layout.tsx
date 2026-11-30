"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SplitPaneLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Left (top on mobile) pane. */
  primary?: React.ReactNode;
  secondary?: React.ReactNode;
  /** Primary pane width percentage on md+ (1-99). */
  ratio?: number;
  /** Reverse the pane order on md+. */
  reversed?: boolean;
}

/** Split-pane page layout (gallery split blocks generalized). Stacks on small screens. */
export const SplitPaneLayout = React.forwardRef<HTMLDivElement, SplitPaneLayoutProps>(function SplitPaneLayout(
  { className, primary, secondary, ratio = 50, reversed = false, ...props }, ref
) {
  const clamped = Math.min(99, Math.max(1, ratio));
  return (
    <div
      ref={ref}
      className={cn("flex w-full flex-col md:flex-row", reversed && "md:flex-row-reverse", className)}
      style={{ ["--split-ratio" as never]: `${clamped}%` }}
      {...props}
    >
      <div className="min-w-0 md:w-[var(--split-ratio)] md:shrink-0">{primary}</div>
      <div className="min-w-0 flex-1">{secondary}</div>
    </div>
  );
});

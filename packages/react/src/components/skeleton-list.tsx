"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { shimmer, type LoaderBaseProps } from "../lib/loader-utils";

export interface SkeletonListProps extends LoaderBaseProps {
  /** Number of placeholder rows. */
  rows?: number;
}

/** Avatar rows placeholder. */
export const SkeletonList = React.forwardRef<HTMLDivElement, SkeletonListProps>(
  ({ rows = 3, label = "Loading list", className, ...props }, ref) => (
    <div ref={ref} role="status" aria-label={label} className={cn("grid w-full max-w-66 gap-3", className)} {...props}>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className={cn(shimmer, "size-8 flex-none rounded-full")} />
          <div className="grid flex-1 gap-2">
            <div className={cn(shimmer, "h-2 w-[55%]")} />
            <div className={cn(shimmer, "h-2 w-[85%]")} />
          </div>
        </div>
      ))}
      <span className="sr-only">{label}</span>
    </div>
  )
);
SkeletonList.displayName = "SkeletonList";

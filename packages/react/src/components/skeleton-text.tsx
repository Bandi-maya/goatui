import * as React from "react";
import { cn } from "../lib/utils";
import { Skeleton } from "./skeleton";

export interface SkeletonTextProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Number of text lines. Default 3. */
  lines?: number;
  /** Width of the last line. Default "60%". */
  lastLineWidth?: string;
  /** Show a title bar above the lines. */
  showTitle?: boolean;
  /** Announced to screen readers. Default "Loading". */
  label?: string;
}

/** Placeholder for a block of text. One status region, the bars are hidden from assistive tech. */
export const SkeletonText = React.forwardRef<HTMLDivElement, SkeletonTextProps>(({ lines = 3, lastLineWidth = "60%", showTitle = false, label = "Loading", className, ...props }, ref) => {
  const n = Math.max(1, Math.floor(lines));
  return (
    <div ref={ref} role="status" aria-busy="true" className={cn("space-y-2", className)} {...props}>
      <span className="sr-only">{label}</span>
      {showTitle && <Skeleton aria-hidden="true" className="mb-4 h-6 w-2/5 motion-reduce:animate-none" />}
      {Array.from({ length: n }, (_, i) => (
        <Skeleton key={i} aria-hidden="true" className="h-4 motion-reduce:animate-none" style={{ width: i === n - 1 && n > 1 ? lastLineWidth : "100%" }} />
      ))}
    </div>
  );
});
SkeletonText.displayName = "SkeletonText";

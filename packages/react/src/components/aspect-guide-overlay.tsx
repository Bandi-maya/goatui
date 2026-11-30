"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface AspectGuideOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grid style. */
  guide?: "thirds" | "golden" | "center";
  /** Cover this over the editing canvas (absolute inset-0). */
}

/** Aspect ratio guide overlay: rule-of-thirds style grid over the crop canvas. */
export const AspectGuideOverlay = React.forwardRef<HTMLDivElement, AspectGuideOverlayProps>(function AspectGuideOverlay(
  { className, guide = "thirds", ...props }, ref
) {
  const xs = guide === "thirds" ? [1 / 3, 2 / 3] : guide === "golden" ? [0.382, 0.618] : [0.5];
  return (
    <div ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)} {...props}>
      {xs.map((x, i) => (
        <span key={`v${i}`} className="absolute inset-y-0 w-px bg-card/60" style={{ left: `${x * 100}%` }} />
      ))}
      {xs.map((x, i) => (
        <span key={`h${i}`} className="absolute inset-x-0 h-px bg-card/60" style={{ top: `${x * 100}%` }} />
      ))}
      {guide === "center" && <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-card/80" />}
    </div>
  );
});

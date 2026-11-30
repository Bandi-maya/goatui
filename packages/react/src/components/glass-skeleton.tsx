"use client";

import * as React from "react";
import { GlassPanel, type GlassPanelProps } from "./glass-panel";
import { cn } from "../lib/utils";

export interface GlassSkeletonProps extends Omit<GlassPanelProps, "children"> {
  /** Number of text lines under the header row. Default 2. */
  lines?: number;
  /** Shows a round avatar placeholder in the header row. Default true. */
  avatar?: boolean;
  /** Accessible name for the loading region. */
  label?: string;
}

const bar = "block rounded-md bg-white/25 animate-pulse motion-reduce:animate-none";

/** Loading placeholder on a glass lens. Marked aria-busy with a status label. */
const GlassSkeleton = React.forwardRef<HTMLDivElement, GlassSkeletonProps>(({ lines = 2, avatar = true, label = "Loading preview", height, className, ...props }, ref) => (
  <GlassPanel ref={ref} height={height ?? 120 + lines * 22} className={cn("max-w-sm", className)} {...props}>
    <div role="status" aria-busy="true" aria-label={label} className="w-full space-y-3">
      <div className="flex items-center gap-3">
        {avatar && <span className={cn(bar, "size-10 shrink-0 rounded-full")} />}
        <div className="flex-1 space-y-2">
          <span className={cn(bar, "h-3 w-3/5")} />
          <span className={cn(bar, "h-3 w-2/5")} />
        </div>
      </div>
      {Array.from({ length: lines }).map((_, i) => (
        <span key={i} className={cn(bar, "h-3", i === lines - 1 ? "w-3/4" : "w-full")} />
      ))}
    </div>
  </GlassPanel>
));
GlassSkeleton.displayName = "GlassSkeleton";

export { GlassSkeleton };

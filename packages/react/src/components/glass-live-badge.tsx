"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { GlassSurface } from "./glass-surface";

export interface GlassLiveBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Badge text. Default "Live". */
  label?: string;
  /** Pulses the dot while true. Stops for reduced motion. Default true. */
  live?: boolean;
}

/** Small status badge on a glass pill with a pulsing dot. */
export function GlassLiveBadge({ label = "Live", live = true, className, ...props }: GlassLiveBadgeProps) {
  return (
    <GlassSurface radius={999} className={cn("inline-block", className)}>
      <span className="flex items-center gap-2 px-3 py-1 text-xs font-medium" {...props}>
        <span aria-hidden="true" className={cn("size-2 rounded-full bg-success", live && "animate-pulse motion-reduce:animate-none")} />
        {label}
      </span>
    </GlassSurface>
  );
}

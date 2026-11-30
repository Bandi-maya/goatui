"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TentPitchChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  /** Pitch number text, for example A12. */
  pitch: string;
  /** Pitch size. */
  size: "small" | "medium" | "large";
  /** Whether the pitch has an electric hook-up. */
  power?: boolean;
  /** Whether the pitch is in shade. */
  shade?: boolean;
}

/** A tent pitch number chip. The number in large type with the size in words and optional Power and Shade words. Solid frame for the primary token. */
const TentPitchChip = React.forwardRef<HTMLSpanElement, TentPitchChipProps>(({ pitch, size, power, shade, className, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex max-w-full items-center gap-2 rounded-md border-2 border-primary bg-card px-2 py-1", className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 16L10 4l8 12M1 16h18M7.5 16L10 11l2.5 5" /></svg>
    <span className="text-base font-bold tabular-nums text-foreground">{pitch}</span>
    <span className="text-xs font-semibold capitalize text-foreground">{size}{power ? ", power" : ""}{shade ? ", shade" : ""}</span>
  </span>
));
TentPitchChip.displayName = "TentPitchChip";

export { TentPitchChip };

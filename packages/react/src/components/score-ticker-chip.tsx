"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ScoreTickerChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  homeCode?: string;
  awayCode?: string;
  homeScore?: number;
  awayScore?: number;
  minute?: number;
  live?: boolean;
}

/** Live score ticker chip: compact pulsing score for a scores ticker bar. */
export const ScoreTickerChip = React.forwardRef<HTMLSpanElement, ScoreTickerChipProps>(function ScoreTickerChip(
  { className, homeCode = "HAR", awayCode = "NOR", homeScore = 2, awayScore = 1, minute = 67, live = true, ...props }, ref
) {
  return (
    <span
      ref={ref}
      className={cn("inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-1 text-xs", className)}
      {...props}
    >
      {live && (
        <span className="relative flex size-1.5" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-destructive opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-1.5 rounded-full bg-destructive" />
        </span>
      )}
      <span className="font-semibold text-foreground">{homeCode}</span>
      <span className="font-semibold tabular-nums text-foreground">{homeScore}-{awayScore}</span>
      <span className="font-semibold text-foreground">{awayCode}</span>
      {live && <span className="tabular-nums text-destructive">{minute}&prime;</span>}
      <span className="sr-only">{live ? `Live: ${homeCode} ${homeScore}, ${awayCode} ${awayScore}, minute ${minute}` : `${homeCode} ${homeScore}, ${awayCode} ${awayScore}`}</span>
    </span>
  );
});

"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TranscriptChapterMarkerRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  timestamp?: string;
  chapter?: string;
  lengthMinutes?: number;
}

/** Transcript chapter marker row: timestamp, chapter title and chapter length. */
export const TranscriptChapterMarkerRow = React.forwardRef<HTMLDivElement, TranscriptChapterMarkerRowProps>(function TranscriptChapterMarkerRow(
  { className, timestamp = "12:40", chapter = "The case against weekly planning meetings", lengthMinutes = 9, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-baseline gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <span className="w-12 shrink-0 font-mono text-xs font-medium tabular-nums text-primary">{timestamp}</span>
      <p className="min-w-0 flex-1 break-words text-sm text-foreground">{chapter}</p>
      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{lengthMinutes} min</span>
    </div>
  );
});

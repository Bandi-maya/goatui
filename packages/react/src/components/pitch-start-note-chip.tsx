"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PitchStartNoteChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  pieceKey?: string;
  startNote?: string;
}

/** Pitch start note chip: the key of a piece and the note each section starts on. */
export const PitchStartNoteChip = React.forwardRef<HTMLSpanElement, PitchStartNoteChipProps>(function PitchStartNoteChip(
  { className, pieceKey = "D major", startNote = "F sharp", ...props }, ref
) {
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-baseline gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs text-primary", className)} {...props}>
      <span className="font-semibold">{pieceKey}</span>
      <span className="break-words">starts on {startNote}</span>
    </span>
  );
});

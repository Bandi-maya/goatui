"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type StainState = "noted" | "treating" | "treated";

export interface StainNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Garment name. */
  garment: string;
  /** Where on the garment. */
  location: string;
  /** What the customer says the stain is. */
  stain: string;
  /** Note state. */
  state: StainState;
  /** Staff note, for example Result not guaranteed. */
  note?: string;
}

const SS: Record<StainState, { word: string; frame: string }> = {
  noted: { word: "Stain noted", frame: "border-warning" },
  treating: { word: "Being treated", frame: "border-primary" },
  treated: { word: "Treatment finished", frame: "border-success" },
};

/** A stain note row. Garment, location and the stain as the customer described it, the state in words (Stain noted, Being treated, Treatment finished) with a frame from the warning, primary and success tokens, and an optional staff note. The row promises no result. */
const StainNoteRow = React.forwardRef<HTMLDivElement, StainNoteRowProps>(({ garment, location, stain, state, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", SS[state].frame, className)} {...props}>
    <div className="flex flex-wrap items-baseline justify-between gap-x-3"><p className="break-words text-sm font-semibold text-foreground">{garment}</p><p role="status" className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{state === "treated" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{SS[state].word}</p></div>
    <p className="text-xs text-muted-foreground">{location}, {stain}</p>
    {note && <p className="mt-0.5 text-xs text-foreground">{note}</p>}
  </div>
));
StainNoteRow.displayName = "StainNoteRow";

export { StainNoteRow };

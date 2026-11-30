"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ScoutState = "idea" | "scouted" | "permit-needed" | "approved" | "rejected";

export interface LocationScoutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Location name. */
  place: string;
  /** Scout note text, for example Open shade, good at 5 pm. */
  note: string;
  /** Drive time text from the base. */
  drive: string;
  /** Scout state. */
  state: ScoutState;
}

const SC: Record<ScoutState, { word: string; cls: string }> = {
  idea: { word: "Idea, not scouted", cls: "border-dashed border-border" },
  scouted: { word: "Scouted", cls: "border-primary" },
  "permit-needed": { word: "Permit needed", cls: "border-warning" },
  approved: { word: "Approved", cls: "border-success" },
  rejected: { word: "Ruled out", cls: "border-destructive" },
};

/** A location scout row. Place, scout note and drive time, and a state in words (Idea, Scouted, Permit needed, Approved, Ruled out) with a pin mark and a frame from the primary, warning, success and destructive tokens. */
const LocationScoutRow = React.forwardRef<HTMLDivElement, LocationScoutRowProps>(({ place, note, drive, state, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md items-start gap-3 rounded-md border-2 bg-card p-3", SC[state].cls, className)} {...props}>
    <svg aria-hidden viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 18s6-5.2 6-10a6 6 0 10-12 0c0 4.800 6 10 6 10z" /><circle cx="10" cy="8" r="2" /></svg>
    <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold text-foreground">{place}</p><p className="text-xs text-muted-foreground">{note}</p><p className="text-xs text-muted-foreground">{drive} drive</p><p role="status" className="mt-1 text-xs font-semibold text-foreground">{SC[state].word}</p></div>
  </div>
));
LocationScoutRow.displayName = "LocationScoutRow";

export { LocationScoutRow };

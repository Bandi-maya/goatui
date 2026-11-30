"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CatchLogEntryRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Species name. */
  species: string;
  /** Length in cm. */
  lengthCm: number;
  /** Weight in kg. */
  weightKg?: number;
  /** Where it was caught. */
  spot: string;
  /** Time text, for example 06:40. */
  time: string;
  /** Whether the fish was released. */
  released: boolean;
  /** Called when Edit entry is pressed. */
  onEdit?: () => void;
}

/** A catch log entry row. Species, length and weight, spot and time, and the outcome in words (Released, Kept) with a mark, framed with the success or plain tokens. */
const CatchLogEntryRow = React.forwardRef<HTMLDivElement, CatchLogEntryRowProps>(({ species, lengthCm, weightKg, spot, time, released, onEdit, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", released ? "border-success" : "border-border", className)} {...props}>
    <div className="min-w-[10rem] flex-1">
      <p className="break-words text-sm font-semibold text-foreground">{species}, {lengthCm} cm{weightKg !== undefined ? `, ${weightKg} kg` : ""}</p>
      <p className="text-xs text-muted-foreground">{spot}, {time}</p>
      <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-foreground">{released && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{released ? "Released" : "Kept"}</p>
    </div>
    {onEdit && <button type="button" onClick={onEdit} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Edit entry</button>}
  </div>
));
CatchLogEntryRow.displayName = "CatchLogEntryRow";

export { CatchLogEntryRow };

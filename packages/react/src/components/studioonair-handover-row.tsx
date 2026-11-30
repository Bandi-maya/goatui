"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface StudioonairHandoverRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Presenter on air now. */
  outgoing: string;
  /** Presenter coming on next. */
  incoming: string;
  /** Minutes until the handover. */
  minutes: number;
}


/** A presenter handover row. The outgoing name solid, a chevron, and the incoming name outlined, with the minutes to the handover, and a line in words (Handover Sam to Priya in 12 min, or Handover Sam to Priya now). Minutes are props from the desk, nothing is advised. */
const StudioonairHandoverRow = React.forwardRef<HTMLDivElement, StudioonairHandoverRowProps>(({ outgoing, incoming, minutes, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex items-center gap-2 text-xs font-bold"><span className="flex-1 rounded-md border-2 border-foreground bg-foreground px-2 py-1.5 text-center text-card">{outgoing}</span><svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-foreground" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4l6 6-6 6" /></svg><span className="flex-1 rounded-md border-2 border-dashed border-foreground px-2 py-1.5 text-center text-foreground">{incoming}</span></div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{minutes <= 0 ? `Handover ${outgoing} to ${incoming} now` : `Handover ${outgoing} to ${incoming} in ${minutes} min`}</p>
  </div>
));
StudioonairHandoverRow.displayName = "StudioonairHandoverRow";

export { StudioonairHandoverRow };

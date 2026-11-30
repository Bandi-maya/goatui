"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface SecuritySurveySlotRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Slot time text. */
  time: string;
  /** Surveyor name. */
  surveyor: string;
  /** Slot length in minutes. */
  minutes: number;
  /** Property text, for example 3 bed house. */
  property?: string;
  /** Whether the slot is taken. */
  booked: boolean;
  /** Called when Book slot is pressed. Shows only while free. */
  onBook?: () => void;
}

/** A home security survey slot row. Time, surveyor, length and property, the state in words (Free, Booked) with a frame from the success and plain tokens, and a Book slot button while free. */
const SecuritySurveySlotRow = React.forwardRef<HTMLDivElement, SecuritySurveySlotRowProps>(({ time, surveyor, minutes, property, booked, onBook, className, ...props }, ref) => (
  <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", booked ? "border-border" : "border-success", className)} {...props}>
    <div className="min-w-[10rem] flex-1"><p className="break-words text-sm font-semibold text-foreground">{time}</p><p className="text-xs text-muted-foreground">{surveyor}, {minutes} min{property ? `, ${property}` : ""}</p><p role="status" className="mt-0.5 text-xs font-semibold text-foreground">{booked ? "Booked" : "Free"}</p></div>
    {!booked && onBook && <button type="button" onClick={onBook} className="min-h-10 shrink-0 rounded-md border-2 border-primary px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60">Book slot</button>}
  </div>
));
SecuritySurveySlotRow.displayName = "SecuritySurveySlotRow";

export { SecuritySurveySlotRow };

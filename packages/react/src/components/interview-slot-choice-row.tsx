"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface InterviewSlotChoiceRowProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Day text, for example Tue 12 Mar. */
  day: string;
  /** Time in the interviewer's zone, for example 15:00 to 15:45. */
  time: string;
  /** Zone label, for example CET. */
  zone: string;
  /** Start in your own zone, for example 19:30. */
  yourTime: string;
  format: "video" | "phone" | "on-site";
  chosen?: boolean;
  /** Taken slots are disabled. */
  taken?: boolean;
}

const FW = { video: "Video call", phone: "Phone", "on-site": "On site" };

/** An interview slot row, shown as a radio. The day, the time with its zone, your own start time written out so the zone gap is clear, the format in words, and Chosen or Taken marks. */
const InterviewSlotChoiceRow = React.forwardRef<HTMLButtonElement, InterviewSlotChoiceRowProps>(({ day, time, zone, yourTime, format, chosen = false, taken = false, className, type = "button", ...props }, ref) => (
  <button ref={ref} type={type} role="radio" aria-checked={chosen} disabled={taken} className={cn("flex min-h-14 w-full max-w-md items-center gap-3 rounded-md border-2 px-3 py-2 text-left disabled:border-dashed disabled:border-border disabled:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", chosen ? "border-foreground bg-muted" : "border-border", className)} {...props}>
    <span aria-hidden className={cn("flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-foreground", chosen && "bg-foreground text-background")}>{chosen && <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}</span>
    <span className="min-w-0 flex-1"><span className={cn("block text-sm font-semibold", taken ? "text-muted-foreground line-through" : "text-foreground")}>{day}, {time} {zone}</span><span className="block text-xs text-muted-foreground">Your time <span className="font-semibold tabular-nums">{yourTime}</span>, {FW[format]}</span></span>
    {taken && <span className="shrink-0 text-xs font-semibold">Taken</span>}{chosen && !taken && <span className="shrink-0 text-xs font-semibold text-foreground">Chosen</span>}
  </button>
));
InterviewSlotChoiceRow.displayName = "InterviewSlotChoiceRow";

export { InterviewSlotChoiceRow };

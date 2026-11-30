"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TrailerStartNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Listed showtime text. */
  showtime: string;
  /** Minutes of trailers and adverts, from the cinema. */
  trailerMinutes: number;
  /** When the film starts, as text, for example about 19:50. */
  filmStarts: string;
  /** Extra note, for example Doors open 20 minutes before. */
  note?: string;
}

/** A trailer start time note row. The listed showtime, the trailer length in words and when the film starts. Times are text from the cinema, nothing is calculated from a clock. */
const TrailerStartNoteRow = React.forwardRef<HTMLDivElement, TrailerStartNoteRowProps>(({ showtime, trailerMinutes, filmStarts, note, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 border-border bg-card p-3", className)} {...props}>
    <p className="text-sm font-semibold text-foreground">Listed {showtime}</p>
    <p className="text-xs text-muted-foreground">Trailers and adverts about {trailerMinutes} {trailerMinutes === 1 ? "minute" : "minutes"}</p>
    <p className="text-xs font-semibold text-foreground">Film starts {filmStarts}</p>
    {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
  </div>
));
TrailerStartNoteRow.displayName = "TrailerStartNoteRow";

export { TrailerStartNoteRow };

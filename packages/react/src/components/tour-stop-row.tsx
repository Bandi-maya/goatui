"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TourNight {
  id: string;
  /** Town or place. */
  place: string;
  /** Accommodation name. */
  name: string;
  /** Nights stayed here. */
  nights: number;
  /** Note, for example Breakfast included. */
  note?: string;
}

export interface TourStopRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Overnight stops in order. */
  stops: TourNight[];
}

/** An accommodation stop row. The overnight stops in order as a numbered list, each with place, name, nights and a note, and a count in words (4 stops, 6 nights). Stops are props. */
const TourStopRow = React.forwardRef<HTMLDivElement, TourStopRowProps>(({ stops, className, ...props }, ref) => {
  const nights = stops.reduce((a, s) => a + s.nights, 0);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p role="status" className="mb-1 text-sm font-semibold text-foreground">{stops.length} {stops.length === 1 ? "stop" : "stops"}, {nights} {nights === 1 ? "night" : "nights"}</p>
      <ol className="flex flex-col gap-2">
        {stops.map((s, i) => (
          <li key={s.id} className="flex items-start gap-2 text-xs"><span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-border font-semibold text-foreground">{i + 1}</span><span className="min-w-0"><span className="block break-words font-semibold text-foreground">{s.place}, {s.name}</span><span className="text-muted-foreground">{s.nights} {s.nights === 1 ? "night" : "nights"}{s.note ? `, ${s.note}` : ""}</span></span></li>
        ))}
      </ol>
    </div>
  );
});
TourStopRow.displayName = "TourStopRow";

export { TourStopRow };

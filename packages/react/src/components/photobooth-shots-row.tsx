"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothShotsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Shots taken in each hour of the event, in order. */
  hours: PhotoboothHour[];
}

export interface PhotoboothHour {
  id: string;
  /** Hour as written, such as 20:00. */
  label: string;
  /** Shots taken in the hour. */
  shots: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A shots per hour row. A column for each hour sized by the shots with the count over it and the busiest hour solid, and a line in words (Shots 112 over 4 hours, busiest 20:00). Counts are props from the desk, nothing is advised. */
const PhotoboothShotsRow = React.forwardRef<HTMLDivElement, PhotoboothShotsRowProps>(({ hours, className, ...props }, ref) => {
  const top = Math.max(1, ...hours.map((h) => h.shots));
  const total = hours.reduce((a, h) => a + h.shots, 0);
  const busiest = hours.find((h) => h.shots === top);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex items-end gap-2 text-xs font-bold tabular-nums text-foreground">{hours.map((h) => (<li key={h.id} className="flex flex-1 flex-col items-center gap-1"><span>{h.shots}</span><span className="flex h-12 w-full items-end"><span className={cn("block w-full rounded-md border-2 border-foreground", h === busiest ? "bg-foreground" : "bg-card")} style={{ height: `${Math.max(8, (h.shots / top) * 100)}%` }} /></span><span>{h.label}</span></li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{hours.length === 0 || !busiest ? "Shots none yet" : `Shots ${total} over ${plural(hours.length, "hour")}, busiest ${busiest.label}`}</p>
    </div>
  );
});
PhotoboothShotsRow.displayName = "PhotoboothShotsRow";

export { PhotoboothShotsRow };

"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BoardingStayCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  petName?: string;
  species?: string;
  checkIn?: string;
  checkOut?: string;
  suite?: string;
  feedingNotes?: string;
  reportStatus?: "sent" | "pending";
}

/** Boarding stay card: booked kennel stay with dates, suite and feeding notes. */
export const BoardingStayCard = React.forwardRef<HTMLDivElement, BoardingStayCardProps>(function BoardingStayCard(
  {
    className,
    petName = "Bruno",
    species = "Dog",
    checkIn = "Fri, 4 Dec",
    checkOut = "Mon, 7 Dec",
    suite = "Suite 6 · garden wing",
    feedingNotes = "Two meals a day, kibble from home; no treats after 8 pm.",
    reportStatus = "sent",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <p className="min-w-0 break-words text-sm font-semibold text-foreground">
          {petName} <span className="font-normal text-muted-foreground">· {species}</span>
        </p>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium", reportStatus === "sent" ? "bg-success/10 text-success" : "bg-warning/10 text-warning")}>
          {reportStatus === "sent" ? "Daily report sent" : "Report pending"}
        </span>
      </div>
      <p className="mt-1 break-words text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{checkIn}</span> to <span className="font-medium text-foreground">{checkOut}</span> · {suite}
      </p>
      <p className="mt-2 break-words rounded-md bg-muted px-2.5 py-1.5 text-xs leading-relaxed text-muted-foreground">{feedingNotes}</p>
    </div>
  );
});

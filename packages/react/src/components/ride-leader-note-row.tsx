"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface RideLeaderNoteRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  leader?: string;
  note?: string;
  postedAgo?: string;
}

/** Ride leader note row: a pre-ride note from the leader, with who wrote it and when. */
export const RideLeaderNoteRow = React.forwardRef<HTMLDivElement, RideLeaderNoteRowProps>(function RideLeaderNoteRow(
  { className, leader = "Nandini Shah", note = "Wet roads after the ferry, so keep a bike length in the descents. Mudguards please.", postedAgo = "posted 2 h ago", ...props }, ref
) {
  return (
    <div ref={ref} role="note" className={cn("w-full rounded-lg border border-border bg-muted p-3", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Ride leader: <span className="text-foreground">{leader}</span> · {postedAgo}</p>
      <p className="mt-1 break-words text-sm text-foreground">{note}</p>
    </div>
  );
});

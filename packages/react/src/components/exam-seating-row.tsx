"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ExamSeatingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  exam?: string;
  date?: string;
  session?: string;
  hall?: string;
  seat?: string;
  reportingTime?: string;
}

/** Exam seating row: hall and seat assignment for one sitting. */
export const ExamSeatingRow = React.forwardRef<HTMLDivElement, ExamSeatingRowProps>(function ExamSeatingRow(
  {
    className,
    exam = "Maths Paper 2",
    date = "Fri, 5 Dec",
    session = "Morning",
    hall = "Hall 2",
    seat = "C-14",
    reportingTime = "8:40 AM",
    ...props
  },
  ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{exam} <span className="font-normal text-muted-foreground">· {date}, {session}</span></p>
        <p className="break-words text-xs text-muted-foreground">Report by {reportingTime}</p>
      </div>
      <div className="shrink-0 text-right">
        <p className="text-sm font-semibold text-foreground">{hall}</p>
        <p className="text-xs tabular-nums text-muted-foreground">seat {seat}</p>
      </div>
    </div>
  );
});

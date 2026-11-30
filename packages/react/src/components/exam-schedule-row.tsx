"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface ExamScheduleRowProps extends Omit<LoaderBaseProps, "children"> {
  subject: string;
  /** Date as ISO (YYYY-MM-DD). */
  date: string;
  time: string;
  /** Minutes. */
  duration: number;
  room?: string;
  /** Today as ISO, passed in. */
  today: string;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Exam row with a date tile, time, duration, room and a days-away count. */
export const ExamScheduleRow = React.forwardRef<HTMLDivElement, ExamScheduleRowProps>(({ subject, date, time, duration, room, today, className, label, ...props }, ref) => {
  const d = new Date(date + "T00:00:00Z");
  const away = Math.round((d.getTime() - Date.parse(today + "T00:00:00Z")) / 86400000);
  const when = away < 0 ? "Done" : away === 0 ? "Today" : away === 1 ? "Tomorrow" : `In ${away} days`;
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${subject}, ${date} ${time}`} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", away < 0 && "opacity-60", className)} {...props}>
      <span aria-hidden="true" className="grid w-11 shrink-0 justify-items-center rounded-lg bg-muted py-1"><span className="text-[10px] font-semibold uppercase text-muted-foreground">{MONTHS[d.getUTCMonth()]}</span><span className="text-base font-semibold tabular-nums text-foreground">{d.getUTCDate()}</span></span>
      <span className="grid min-w-0 flex-1 gap-0.5"><span className="truncate text-sm font-medium text-foreground">{subject}</span><span className="text-xs tabular-nums text-muted-foreground">{time}, {duration} min{room ? `, Room ${room}` : ""}</span></span>
      <span className={cn("shrink-0 text-xs font-semibold", away >= 0 && away <= 2 ? "text-destructive" : "text-muted-foreground")}>{when}</span>
    </div>
  );
});
ExamScheduleRow.displayName = "ExamScheduleRow";

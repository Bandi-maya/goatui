"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface TimetableBlockProps extends Omit<LoaderBaseProps, "children" | "title"> {
  subject: string;
  room?: string;
  teacher?: string;
  /** Start and end as HH:MM, 24-hour. */
  start: string;
  end: string;
  /** Visual tone index 0 to 4. */
  tone?: number;
  /** Pixels per hour for height. */
  hourHeight?: number;
  current?: boolean;
}

const TONES = ["bg-primary/15 border-primary/40", "bg-success/15 border-success/40", "bg-warning/20 border-warning/50", "bg-destructive/15 border-destructive/40", "bg-muted border-border"];
const mins = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0); };

/** Timetable block whose height follows its duration. Put it in a day column. */
export const TimetableBlock = React.forwardRef<HTMLDivElement, TimetableBlockProps>(({ subject, room, teacher, start, end, tone = 0, hourHeight = 56, current, className, label, style, ...props }, ref) => {
  const h = Math.max(28, ((mins(end) - mins(start)) / 60) * hourHeight - 2);
  return (
    <div ref={ref} role="listitem" aria-label={label ?? `${subject}, ${start} to ${end}${room ? `, room ${room}` : ""}`} aria-current={current ? "time" : undefined} className={cn("box-border grid content-start gap-0.5 overflow-hidden rounded-lg border px-2", h < 44 ? "grid-flow-col items-center justify-start gap-2 py-0" : "py-1.5", TONES[tone % TONES.length], current && "ring-2 ring-primary", className)} style={{ height: h, ...style }} {...props}>
      <span className="truncate text-xs font-semibold text-foreground">{subject}</span>
      <span className="truncate text-[11px] tabular-nums text-muted-foreground">{start} to {end}{room ? `, ${room}` : ""}</span>
      {teacher && h > 52 && <span className="truncate text-[11px] text-muted-foreground">{teacher}</span>}
    </div>
  );
});
TimetableBlock.displayName = "TimetableBlock";

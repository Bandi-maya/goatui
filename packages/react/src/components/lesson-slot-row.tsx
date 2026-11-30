"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LessonSlotRowProps extends Base {
  /** Time text, for example "Tue 4:00 pm". */
  time: string;
  /** Length text, for example "1 hour". */
  length: string;
  status: "open" | "booked" | "yours";
  onBook?: () => void;
}

/** Driving lesson slot row. Says Open, Booked or Your lesson, with a Book button on open slots. */
export const LessonSlotRow = React.forwardRef<HTMLDivElement, LessonSlotRowProps>(({ time, length, status, onBook, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? time}</p>
        <p className="m-0 text-xs text-muted-foreground">{length}</p>
      </div>
      {status === "open" && onBook ? <button type="button" onClick={onBook} aria-label={`Book ${time}`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Book</button> : <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "yours" ? "bg-success/15" : "bg-muted")}>{status === "open" ? "Open" : status === "yours" ? "Your lesson" : "Booked"}</span>}
    </div>
  );
});
LessonSlotRow.displayName = "LessonSlotRow";

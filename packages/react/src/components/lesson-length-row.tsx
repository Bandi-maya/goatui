"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";
export interface LessonLengthRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  length?: string;
  booked?: string;
}

/** Lesson length row: how long each lesson runs and the number booked. */
export const LessonLengthRow = React.forwardRef<HTMLDivElement, LessonLengthRowProps>(function LessonLengthRow(
  { className, length = "Two hour lessons", booked = "6 lessons booked", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{length}</p>
        <p className="break-words text-xs text-muted-foreground">{booked}</p>
      </div>
      <span className={cn("shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold", "border-primary/40 bg-primary/10 text-primary")}>{"Lessons"}</span>
    </div>
  );
});

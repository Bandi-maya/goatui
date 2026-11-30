"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { FOCUS_RING } from "./check-box";

export interface SkiSchoolLessonRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lesson?: string;
  instructor?: string;
  time?: string;
  spotsLeft?: number;
  onBook?: () => void;
}

/** Ski school lesson row: lesson, instructor, time and spots left with a book action. */
export const SkiSchoolLessonRow = React.forwardRef<HTMLDivElement, SkiSchoolLessonRowProps>(function SkiSchoolLessonRow(
  { className, lesson = "Beginner parallel turns", instructor = "Instructor Lars", time = "10:00 AM", spotsLeft = 3, onBook, ...props }, ref
) {
  const full = spotsLeft <= 0;
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium text-foreground">{lesson}</p>
        <p className="break-words text-xs text-muted-foreground"><span className="tabular-nums">{time}</span> · {instructor} · {full ? "Full" : `${spotsLeft} spots left`}</p>
      </div>
      <button
        type="button"
        disabled={full}
        onClick={onBook}
        className={cn(
          "shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 ease-out motion-reduce:transition-none",
          full ? "cursor-not-allowed border-border bg-muted text-muted-foreground" : "border-primary bg-primary/10 text-primary",
          FOCUS_RING
        )}
      >
        {full ? "Full" : "Book"}
      </button>
    </div>
  );
});

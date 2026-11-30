"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface InstructorFeedbackNoteRowProps extends Base {
  instructor: string;
  /** Lesson date text. */
  date?: string;
  /** What to work on next. */
  note: string;
}

/** Instructor feedback note after a lesson. */
export const InstructorFeedbackNoteRow = React.forwardRef<HTMLDivElement, InstructorFeedbackNoteRowProps>(({ instructor, date, note, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs tabular-nums text-muted-foreground">{label ?? instructor}{date ? ` · ${date}` : ""}</p>
      <p className="m-0 mt-0.5 break-words text-sm text-foreground">{note}</p>
    </div>
  );
});
InstructorFeedbackNoteRow.displayName = "InstructorFeedbackNoteRow";

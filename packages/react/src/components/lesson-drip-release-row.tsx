"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LessonDripReleaseRowProps extends Base {
  /** Lesson title. */
  lesson: string;
  /** Release date text, for example "Mar 12". */
  releaseOn?: string;
  status: "released" | "scheduled";
}

/** Lesson drip release row. Says Released or Releases on a date. */
export const LessonDripReleaseRow = React.forwardRef<HTMLDivElement, LessonDripReleaseRowProps>(({ lesson, releaseOn, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? lesson}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "released" ? "bg-success/15" : "bg-muted")}>{status === "released" ? "Released" : releaseOn ? `Releases ${releaseOn}` : "Scheduled"}</span>
    </div>
  );
});
LessonDripReleaseRow.displayName = "LessonDripReleaseRow";

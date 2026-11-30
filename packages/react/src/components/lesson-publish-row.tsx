"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type LessonPublishState = "draft" | "scheduled" | "published";

export interface LessonPublishRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Lesson name. */
  lesson: string;
  /** Module the lesson sits in. */
  module: string;
  /** Video length text, for example 8:20. */
  length: string;
  /** Publish state. */
  status: LessonPublishState;
  /** When a scheduled lesson goes live, for example Mon 9 Dec. */
  publishOn?: string;
  /** Called when Publish now is pressed. */
  onPublish?: () => void;
}

/** A lesson publish status row. Lesson, module and length, a state in words (Draft, Scheduled for a date, Published) drawn with a dashed, plain or solid mark, and a Publish now button until it is live. */
const LessonPublishRow = React.forwardRef<HTMLDivElement, LessonPublishRowProps>(({ lesson, module, length, status, publishOn, onPublish, className, ...props }, ref) => {
  const word = status === "published" ? "Published" : status === "scheduled" ? `Scheduled for ${publishOn ?? "a later date"}` : "Draft";
  return (
    <div ref={ref} className={cn("flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border-2 bg-card p-3", status === "draft" ? "border-dashed border-border" : "border-border", className)} {...props}>
      <div className="min-w-[13rem] flex-1">
        <p className="break-words text-sm font-semibold text-foreground">{lesson}</p>
        <p className="text-xs text-muted-foreground">{module}, {length}</p>
        <p role="status" className={cn("mt-1 inline-flex items-center gap-1 whitespace-nowrap rounded-md border-2 px-1.5 py-0.5 text-xs font-semibold", status === "published" ? "border-foreground bg-foreground text-background" : status === "scheduled" ? "border-foreground text-foreground" : "border-dashed border-foreground text-foreground")}>{status === "published" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{word}</p>
      </div>
      {status !== "published" && <button type="button" onClick={onPublish} className="min-h-10 shrink-0 rounded-md border-2 border-foreground px-3 text-xs font-semibold text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Publish now</button>}
    </div>
  );
});
LessonPublishRow.displayName = "LessonPublishRow";

export { LessonPublishRow };

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { TickIcon } from "../lib/select-shared";
import { FOCUS_RING } from "./check-box";

export interface TeacherAssignmentRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle" | "title"> {
  title?: string;
  detail?: string;
  due?: string;
  completed?: boolean;
  onToggle?: (completed: boolean) => void;
}

/** Teacher assignment row: assigned exercise with due date and done toggle. */
export const TeacherAssignmentRow = React.forwardRef<HTMLDivElement, TeacherAssignmentRowProps>(function TeacherAssignmentRow(
  { className, title = "Hanons exercise no. 4", detail = "Hands together, even tone", due = "due Friday", completed = false, onToggle, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center gap-3 border-b border-border py-2 last:border-0", className)} {...props}>
      <button
        type="button"
        role="checkbox"
        aria-checked={completed}
        aria-label={completed ? `Mark ${title} as not done` : `Mark ${title} as done`}
        onClick={() => onToggle?.(!completed)}
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ease-out motion-reduce:transition-none",
          completed ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background",
          FOCUS_RING
        )}
      >
        {completed && <TickIcon size={11} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={cn("break-words text-sm text-foreground", completed && "text-muted-foreground line-through")}>{title}</p>
        <p className="break-words text-xs text-muted-foreground">{detail}</p>
      </div>
      <span className="shrink-0 text-xs text-muted-foreground">{due}</span>
    </div>
  );
});

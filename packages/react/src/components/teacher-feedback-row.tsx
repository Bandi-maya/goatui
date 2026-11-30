"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TeacherFeedbackRowProps extends Base {
  teacher: string;
  note: string;
  date?: string;
  read?: boolean;
  onMarkRead?: () => void;
}

/** Teacher feedback note row with a Read or New word. */
export const TeacherFeedbackRow = React.forwardRef<HTMLDivElement, TeacherFeedbackRowProps>(({ teacher, note, date, read, onMarkRead, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-start gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 text-sm"><span className="font-semibold text-foreground">{label ?? teacher}</span>{date && <span className="text-xs text-muted-foreground"> {"\u00b7"} {date}</span>}</p>
      <p className="m-0 mt-0.5 break-words text-sm text-foreground">{note}</p>
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", read ? "bg-muted" : "bg-primary/15")}>{read ? "Read" : "New"}</span>
    {onMarkRead && !read && <button type="button" onClick={onMarkRead} aria-label={`Mark feedback from ${teacher} as read`} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Got it</button>}
  </div>
));
TeacherFeedbackRow.displayName = "TeacherFeedbackRow";

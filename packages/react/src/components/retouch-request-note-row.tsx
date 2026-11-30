"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RetouchRequestNoteRowProps extends Base {
  photo: string;
  /** What the client asked for. */
  note: string;
  status: "requested" | "working" | "done";
}

/** Retouch request note. Says Requested, In progress or Done. */
export const RetouchRequestNoteRow = React.forwardRef<HTMLDivElement, RetouchRequestNoteRowProps>(({ photo, note, status, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? photo}</p>
        <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "done" ? "bg-success/15" : status === "working" ? "bg-primary/10" : "bg-warning/20")}>{status === "done" ? "Done" : status === "working" ? "In progress" : "Requested"}</span>
      </div>
      <p className="m-0 mt-0.5 break-words text-sm text-muted-foreground">{note}</p>
    </div>
  );
});
RetouchRequestNoteRow.displayName = "RetouchRequestNoteRow";

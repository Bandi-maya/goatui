"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ExclusionNoteRowProps extends Base {
  /** What is not covered, for example "Flood damage". */
  topic: string;
  /** Plain-language note. */
  note: string;
}

/** Policy exclusion note. Always carries the words Not covered. */
export const ExclusionNoteRow = React.forwardRef<HTMLDivElement, ExclusionNoteRowProps>(({ topic, note, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-center gap-3">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? topic}</p>
        <span className="inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground bg-muted">Not covered</span>
      </div>
      <p className="m-0 mt-0.5 break-words text-xs text-muted-foreground">{note}</p>
    </div>
  );
});
ExclusionNoteRow.displayName = "ExclusionNoteRow";

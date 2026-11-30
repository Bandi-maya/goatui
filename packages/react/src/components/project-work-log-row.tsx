"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ProjectWorkLogRowProps extends Base {
  /** Date text. */
  date: string;
  minutes: number;
  note?: string;
}

/** Work log row for one session on a project. */
export const ProjectWorkLogRow = React.forwardRef<HTMLDivElement, ProjectWorkLogRowProps>(({ date, minutes, note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 text-sm font-semibold text-foreground">{label ?? date}</p>
      {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
    </div>
    <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">{minutes} min</p>
  </div>
));
ProjectWorkLogRow.displayName = "ProjectWorkLogRow";

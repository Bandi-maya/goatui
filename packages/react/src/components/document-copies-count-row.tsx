"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface DocumentCopiesCountRowProps extends Base {
  required: number;
  supplied: number;
}

/** Copies supplied against copies required. Says Complete or the number short. */
export const DocumentCopiesCountRow = React.forwardRef<HTMLDivElement, DocumentCopiesCountRowProps>(({ required, supplied, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Copies"}</p>
        <p className="m-0 text-sm font-semibold tabular-nums text-foreground">{supplied} of {required} supplied</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", supplied >= required ? "bg-success/15" : "bg-muted")}>{supplied >= required ? "Complete" : `${required - supplied} short`}</span>
    </div>
  );
});
DocumentCopiesCountRow.displayName = "DocumentCopiesCountRow";

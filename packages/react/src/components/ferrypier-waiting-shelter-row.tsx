"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FerrypierWaitingShelterRowProps extends Base {
  /** Waiting shelter text, as given. */
  shelter: string;
  /** Whether swept. */
  swept: boolean;
}

/** Waiting shelter row. Says Swept or Not swept. */
export const FerrypierWaitingShelterRow = React.forwardRef<HTMLDivElement, FerrypierWaitingShelterRowProps>(({ shelter, swept, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Waiting shelter"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{shelter}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", swept ? "bg-success/15" : "bg-muted")}>{swept ? "Swept" : "Not swept"}</span>
    </div>
  );
});
FerrypierWaitingShelterRow.displayName = "FerrypierWaitingShelterRow";

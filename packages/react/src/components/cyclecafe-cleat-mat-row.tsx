"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CyclecafeCleatMatRowProps extends Base {
  /** Cleat mat text, as given. */
  mat: string;
  /** Whether laid. */
  laid: boolean;
}

/** Cleat mat row. Says Laid or Not laid. */
export const CyclecafeCleatMatRow = React.forwardRef<HTMLDivElement, CyclecafeCleatMatRowProps>(({ mat, laid, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Cleat mat"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{mat}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", laid ? "bg-success/15" : "bg-muted")}>{laid ? "Laid" : "Not laid"}</span>
    </div>
  );
});
CyclecafeCleatMatRow.displayName = "CyclecafeCleatMatRow";

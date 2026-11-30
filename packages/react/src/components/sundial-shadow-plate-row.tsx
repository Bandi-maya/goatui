"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SundialShadowPlateRowProps extends Base {
  /** Shadow plate text, as given. */
  plate: string;
  /** Whether aligned. */
  aligned: boolean;
}

/** Shadow plate row. Says Aligned or Off. */
export const SundialShadowPlateRow = React.forwardRef<HTMLDivElement, SundialShadowPlateRowProps>(({ plate, aligned, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Shadow plate"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{plate}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", aligned ? "bg-success/15" : "bg-muted")}>{aligned ? "Aligned" : "Off"}</span>
    </div>
  );
});
SundialShadowPlateRow.displayName = "SundialShadowPlateRow";

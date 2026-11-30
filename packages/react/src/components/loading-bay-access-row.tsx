"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LoadingBayAccessRowProps extends Base {
  /** Bay name, for example "Bay 2". */
  bay: string;
  /** Height limit text, for example "Up to 2.8 m". */
  clearance?: string;
  free: boolean;
}

/** Loading bay access row. Says Bay free or Bay busy. */
export const LoadingBayAccessRow = React.forwardRef<HTMLDivElement, LoadingBayAccessRowProps>(({ bay, clearance, free, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? bay}</p>
        {clearance && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{clearance}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", free ? "bg-success/15" : "bg-warning/20")}>{free ? "Bay free" : "Bay busy"}</span>
    </div>
  );
});
LoadingBayAccessRow.displayName = "LoadingBayAccessRow";

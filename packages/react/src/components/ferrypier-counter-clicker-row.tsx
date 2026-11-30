"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FerrypierCounterClickerRowProps extends Base {
  /** Counter clicker text, as given. */
  clicker: string;
  /** Whether reset. */
  reset: boolean;
}

/** Counter clicker row. Says Reset or Not reset. */
export const FerrypierCounterClickerRow = React.forwardRef<HTMLDivElement, FerrypierCounterClickerRowProps>(({ clicker, reset, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Counter clicker"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{clicker}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", reset ? "bg-success/15" : "bg-muted")}>{reset ? "Reset" : "Not reset"}</span>
    </div>
  );
});
FerrypierCounterClickerRow.displayName = "FerrypierCounterClickerRow";

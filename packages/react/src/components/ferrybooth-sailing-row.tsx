"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FerryboothSailingRowProps extends Base {
  /** Departure text, as given. */
  departure: string;
  /** Whether sailing. */
  sailing: boolean;
}

/** Sailing row. Says Sailing or Not sailing. */
export const FerryboothSailingRow = React.forwardRef<HTMLDivElement, FerryboothSailingRowProps>(({ departure, sailing, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Departure"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{departure}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", sailing ? "bg-success/15" : "bg-muted")}>{sailing ? "Sailing" : "Not sailing"}</span>
    </div>
  );
});
FerryboothSailingRow.displayName = "FerryboothSailingRow";

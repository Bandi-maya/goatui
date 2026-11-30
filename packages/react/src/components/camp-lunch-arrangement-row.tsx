"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampLunchArrangementRowProps extends Base {
  lunch: "packed" | "provided" | "none";
  /** Note text. */
  note?: string;
}

/** Lunch row. Says Packed lunch, Lunch provided or No lunch. */
export const CampLunchArrangementRow = React.forwardRef<HTMLDivElement, CampLunchArrangementRowProps>(({ lunch, note, className, label, ...props }, ref) => {
  const names = { packed: "Packed lunch", provided: "Lunch provided", none: "No lunch" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Lunch"}</p>
        {note && <p className="m-0 break-words text-xs text-muted-foreground">{note}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", lunch === "provided" ? "bg-success/15" : "bg-muted")}>{names[lunch]}</span>
    </div>
  );
});
CampLunchArrangementRow.displayName = "CampLunchArrangementRow";

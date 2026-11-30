"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ChessclubWithdrawalRowProps extends Base {
  /** Entry text, as given. */
  entry: string;
  /** Whether withdrawn. */
  withdrawn: boolean;
}

/** Entry row. Says Withdrawn or Playing. */
export const ChessclubWithdrawalRow = React.forwardRef<HTMLDivElement, ChessclubWithdrawalRowProps>(({ entry, withdrawn, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Entry"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{entry}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", withdrawn ? "bg-success/15" : "bg-muted")}>{withdrawn ? "Withdrawn" : "Playing"}</span>
    </div>
  );
});
ChessclubWithdrawalRow.displayName = "ChessclubWithdrawalRow";

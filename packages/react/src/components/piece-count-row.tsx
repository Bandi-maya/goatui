"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PieceCountRowProps extends Base {
  game: string;
  counted: number;
  expected: number;
}

/** Piece count check after a game. Says Complete or Missing N. */
export const PieceCountRow = React.forwardRef<HTMLDivElement, PieceCountRowProps>(({ game, counted, expected, className, label, ...props }, ref) => {
  const missing = Math.max(0, expected - counted);
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? game}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{counted} of {expected} pieces counted</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", missing > 0 ? "bg-destructive/15" : "bg-success/15")}>{missing > 0 ? `Missing ${missing}` : "Complete"}</span>
    </div>
  );
});
PieceCountRow.displayName = "PieceCountRow";

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PieceProgressRowPropsHx extends Base {
  piece: string;
  composer?: string;
  /** Measures learned so far. */
  measuresDone: number;
  measuresTotal: number;
}

/** Lesson piece progress in measures. The count is written out. */
export const PieceProgressRowHx = React.forwardRef<HTMLDivElement, PieceProgressRowPropsHx>(({ piece, composer, measuresDone, measuresTotal, className, label, ...props }, ref) => {
  const total = Math.max(1, measuresTotal);
  const done = Math.min(total, Math.max(0, measuresDone));
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="flex items-baseline gap-2">
        <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? piece}</p>
        <p className="m-0 shrink-0 text-xs tabular-nums text-muted-foreground">{done} of {total} measures</p>
      </div>
      {composer && <p className="m-0 text-xs text-muted-foreground">{composer}</p>}
      <div role="progressbar" aria-label={`${piece} progress`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${(done / total) * 100}%` }} /></div>
    </div>
  );
});
PieceProgressRowHx.displayName = "PieceProgressRowHx";

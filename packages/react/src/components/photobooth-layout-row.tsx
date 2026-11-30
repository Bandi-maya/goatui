"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface PhotoboothLayoutRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Rows of frames on a strip. */
  rows: number;
  /** Columns of frames on a strip. */
  columns: number;
}


/** A strip layout row. A strip drawn as a grid of frames from the rows and columns, and a line in words (Layout 4 frames in 4 rows and 1 column). Counts are props from the desk, nothing is advised. */
const PhotoboothLayoutRow = React.forwardRef<HTMLDivElement, PhotoboothLayoutRowProps>(({ rows, columns, className, ...props }, ref) => {
  const r = Math.max(1, Math.min(rows, 8));
  const c = Math.max(1, Math.min(columns, 4));
  const n = rows * columns;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="inline-grid gap-1 rounded-md border-2 border-foreground bg-card p-1" style={{ gridTemplateColumns: `repeat(${c}, 2.25rem)` }}>{Array.from({ length: r * c }, (_, i) => (<span key={i} className="h-7 rounded-md border-2 border-foreground bg-foreground" />))}</div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Layout ${n} ${n === 1 ? "frame" : "frames"} in ${rows} ${rows === 1 ? "row" : "rows"} and ${columns} ${columns === 1 ? "column" : "columns"}`}</p>
    </div>
  );
});
PhotoboothLayoutRow.displayName = "PhotoboothLayoutRow";

export { PhotoboothLayoutRow };

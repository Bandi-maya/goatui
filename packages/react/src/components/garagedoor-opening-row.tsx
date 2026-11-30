"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorOpeningRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Opening width in centimetres. */
  width: number;
  /** Opening height in centimetres. */
  height: number;
}


/** A door opening row. A box drawn in proportion to the width and height with both sizes beside it, and a line in words (Opening 240 x 210 cm). Sizes are props from the desk, nothing is advised. */
const GaragedoorOpeningRow = React.forwardRef<HTMLDivElement, GaragedoorOpeningRowProps>(({ width, height, className, ...props }, ref) => {
  const k = 96 / Math.max(width, height, 1);
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex items-center gap-3 text-xs font-bold tabular-nums text-foreground">
        <span className="block rounded-md border-2 border-foreground" style={{ width: `${Math.max(12, width * k)}px`, height: `${Math.max(12, height * k)}px` }} />
        <span className="flex flex-col"><span>{`W ${width} cm`}</span><span>{`H ${height} cm`}</span></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Opening ${width} x ${height} cm`}</p>
    </div>
  );
});
GaragedoorOpeningRow.displayName = "GaragedoorOpeningRow";

export { GaragedoorOpeningRow };

"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairMarginsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Column of the left margin stop. */
  left: number;
  /** Column of the right margin stop. */
  right: number;
  /** Columns on the line. Defaults to 80. */
  width?: number;
}


/** A margin stops row. A column line with a heavy stop at the left and right columns and the span between them filled, and a line in words (Margins 10 to 70 of 80 columns, 60 wide). Columns are props from the bench, display only, nothing is advised. */
const TypewriterrepairMarginsRow = React.forwardRef<HTMLDivElement, TypewriterrepairMarginsRowProps>(({ left, right, width = 80, className, ...props }, ref) => {
  const w = Math.max(1, width);
  const p = (c: number) => `${Math.min(100, Math.max(0, (c / w) * 100))}%`;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="px-2 text-xs font-bold tabular-nums text-foreground">
        <div className="relative h-6 border-b-2 border-foreground">
          <span className="absolute top-2 h-3 bg-foreground" style={{ left: p(left), width: `calc(${p(right)} - ${p(left)})` }} />
          <span className="absolute top-0 -ml-0.5 h-6 border-l-4 border-foreground" style={{ left: p(left) }} />
          <span className="absolute top-0 -ml-0.5 h-6 border-l-4 border-foreground" style={{ left: p(right) }} />
        </div>
        <div className="mt-0.5 flex justify-between"><span>0</span><span>{width}</span></div>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Margins ${left} to ${right} of ${width} columns, ${Math.max(0, right - left)} wide`}</p>
    </div>
  );
});
TypewriterrepairMarginsRow.displayName = "TypewriterrepairMarginsRow";

export { TypewriterrepairMarginsRow };

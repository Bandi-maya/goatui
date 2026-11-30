"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairSpacingRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Line spacing setting. */
  spacing: number;
  /** Settings on the machine. Defaults to 1, 1.5, 2 and 3. */
  options?: number[];
}


/** A line spacing row. A chip for each setting with the chosen one solid, and a line in words (Spacing 1.5 lines). The setting is a prop from the bench, display only, nothing is advised. */
const TypewriterrepairSpacingRow = React.forwardRef<HTMLDivElement, TypewriterrepairSpacingRowProps>(({ spacing, options = [1, 1.5, 2, 3], className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex gap-2 text-xs font-bold tabular-nums">{options.map((o) => (<li key={o} className={cn("flex h-8 w-12 items-center justify-center rounded-md border-2 border-foreground", o === spacing ? "bg-foreground text-background" : "bg-card text-foreground")}>{o}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Spacing ${spacing} ${spacing === 1 ? "line" : "lines"}`}</p>
    </div>
  );
});
TypewriterrepairSpacingRow.displayName = "TypewriterrepairSpacingRow";

export { TypewriterrepairSpacingRow };

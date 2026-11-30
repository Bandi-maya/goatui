"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface TypewriterrepairSkewRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Paper skew in degrees. */
  degrees: number;
  /** Skew limit in degrees, set by the parent. */
  limit: number;
}


/** A paper skew row. A page drawn turned by the skew beside a straight page, and a line in words (Skew 1.5 degrees, within the 2 limit). Values are props from the bench, display only, nothing is advised. */
const TypewriterrepairSkewRow = React.forwardRef<HTMLDivElement, TypewriterrepairSkewRowProps>(({ degrees, limit, className, ...props }, ref) => {
  const within = Math.abs(degrees) <= limit;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", within ? "border-border" : "border-warning", className)} {...props}>
      <div aria-hidden className="flex items-center gap-6 px-2 py-1 text-xs font-bold text-foreground">
        <span className="flex flex-col items-center gap-1"><span className="h-12 w-9 rounded-sm border-2 border-foreground bg-card" /><span>straight</span></span>
        <span className="flex flex-col items-center gap-1"><span className="h-12 w-9 rounded-sm border-2 border-foreground bg-foreground" style={{ transform: `rotate(${Math.max(-30, Math.min(30, degrees * 4))}deg)` }} /><span>fed</span></span>
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Skew ${degrees} degrees, ${within ? "within" : "past"} the ${limit} limit`}</p>
    </div>
  );
});
TypewriterrepairSkewRow.displayName = "TypewriterrepairSkewRow";

export { TypewriterrepairSkewRow };

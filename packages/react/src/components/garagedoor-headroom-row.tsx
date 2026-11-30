"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface GaragedoorHeadroomRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Headroom above the opening in centimetres. */
  have: number;
  /** Headroom the door asks for in centimetres. */
  need: number;
}


/** A headroom row. A bar filled to the headroom with a tall mark at the headroom the door asks for, a dashed gap when short, and a line in words (Headroom 32 cm of 30 cm needed). Both values are props from the desk, nothing is advised. */
const GaragedoorHeadroomRow = React.forwardRef<HTMLDivElement, GaragedoorHeadroomRowProps>(({ have, need, className, ...props }, ref) => {
  const max = Math.max(have, need) * 1.1 || 1;
  const short = have < need;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3", short ? "border-warning" : "border-border", className)} {...props}>
      <div aria-hidden className="relative h-4 rounded-md border-2 border-foreground">
        <div className="h-full bg-foreground" style={{ width: `${(have / max) * 100}%` }} />
        {short ? <div className="absolute inset-y-0 border-2 border-dashed border-foreground" style={{ left: `${(have / max) * 100}%`, width: `${((need - have) / max) * 100}%` }} /> : null}
        <span className="absolute -top-1.5 -bottom-1.5 border-l-4 border-foreground" style={{ left: `${(need / max) * 100}%` }} />
      </div>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{short ? `Headroom ${have} cm, ${need - have} cm short of ${need} cm needed` : `Headroom ${have} cm of ${need} cm needed`}</p>
    </div>
  );
});
GaragedoorHeadroomRow.displayName = "GaragedoorHeadroomRow";

export { GaragedoorHeadroomRow };

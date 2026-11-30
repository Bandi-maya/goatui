"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CrateflipPressRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Year of the first pressing. */
  pressed: number;
  /** Year of the pressing in hand, when it is a reissue. */
  reissued?: number;
}

const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A pressing year row. A timeline with a mark for the first pressing and a mark for the reissue and a line in words (Pressed 1977, reissued 2021, 44 years apart, or Pressed 1977, first pressing). Years are props from the sleeve, nothing is priced. */
const CrateflipPressRow = React.forwardRef<HTMLDivElement, CrateflipPressRowProps>(({ pressed, reissued, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex items-center"><span className="h-3 w-3 rounded-md border-2 border-foreground bg-foreground" /><span className="h-0.5 flex-1 bg-foreground" />{reissued !== undefined ? <span className="h-3 w-3 rounded-md border-2 border-foreground bg-card" /> : null}</div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{reissued !== undefined ? `Pressed ${pressed}, reissued ${reissued}, ${plural(reissued - pressed, "year")} apart` : `Pressed ${pressed}, first pressing`}</p>
  </div>
));
CrateflipPressRow.displayName = "CrateflipPressRow";

export { CrateflipPressRow };

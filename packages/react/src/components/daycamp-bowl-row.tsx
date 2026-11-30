"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface DaycampBowlRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Cups in one meal. */
  cups: number;
  /** Meals in a day. */
  meals: number;
}

const num = (n: number) => Number(n.toFixed(2));
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

/** A meal portion row. One bowl per meal with the cups in words and a line giving the day (1.5 cups, 2 meals, 3 cups a day). Portions are props from the owner card, nothing is advised. */
const DaycampBowlRow = React.forwardRef<HTMLDivElement, DaycampBowlRowProps>(({ cups, meals, className, ...props }, ref) => {
  return (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <div aria-hidden className="flex gap-2">{Array.from({ length: meals }, (_, i) => (<span key={i} className="flex h-8 flex-1 items-center justify-center rounded-md border-2 border-foreground bg-muted text-xs font-semibold text-foreground">{num(cups)}</span>))}</div>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`${num(cups)} ${cups === 1 ? "cup" : "cups"}, ${plural(meals, "meal")}, ${num(cups * meals)} ${cups * meals === 1 ? "cup" : "cups"} a day`}</p>
  </div>
  );
});
DaycampBowlRow.displayName = "DaycampBowlRow";

export { DaycampBowlRow };

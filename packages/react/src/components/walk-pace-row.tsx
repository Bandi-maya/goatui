"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface WalkPaceRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Grade from 1 to 5, set by the operator. */
  grade: number;
  /** Grade label, for example Moderate. */
  label: string;
  /** Pace text, for example About 3 km/h with stops. */
  pace: string;
  /** Walking time text, for example 6 to 7 hours a day. */
  hours?: string;
}

/** A pace and grade row. Five numbered cells with the cells up to the grade filled solid, the grade in words (Grade 3 of 5, Moderate), the pace and the walking time. The grade is a prop, so the cells never rely on colour alone. */
const WalkPaceRow = React.forwardRef<HTMLDivElement, WalkPaceRowProps>(({ grade, label, pace, hours, className, ...props }, ref) => {
  const g = Math.min(5, Math.max(1, Math.round(grade)));
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <div aria-hidden className="flex gap-1">{[1, 2, 3, 4, 5].map((n) => <span key={n} className={cn("flex h-8 flex-1 items-center justify-center rounded-md border-2 text-xs font-semibold", n <= g ? "border-foreground bg-foreground text-background" : "border-border text-muted-foreground")}>{n}</span>)}</div>
      <p role="status" className="mt-2 text-sm font-semibold text-foreground">Grade {g} of 5, {label}</p>
      <p className="text-xs text-muted-foreground">{pace}{hours ? `, ${hours}` : ""}</p>
    </div>
  );
});
WalkPaceRow.displayName = "WalkPaceRow";

export { WalkPaceRow };

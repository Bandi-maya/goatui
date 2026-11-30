"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CourseRevenueTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Course name. */
  course: string;
  /** Revenue this month. */
  revenue: number;
  /** Revenue last month. */
  previous: number;
  /** Paying students this month. */
  students: number;
  currency?: string;
}

/** A revenue per course tile. The amount, the move against last month in words with a chevron (Up 12% on last month), the student count and the average per student. */
const CourseRevenueTile = React.forwardRef<HTMLDivElement, CourseRevenueTileProps>(({ course, revenue, previous, students, currency = "$", className, ...props }, ref) => {
  const change = previous > 0 ? Math.round(((revenue - previous) / previous) * 100) : 0;
  const per = students > 0 ? Math.round(revenue / students) : 0;
  return (
    <div ref={ref} className={cn("w-full max-w-xs rounded-md border border-border bg-card p-4", className)} {...props}>
      <p className="truncate text-sm font-semibold text-foreground">{course}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{currency}{revenue.toLocaleString("en-US")}</p>
      <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-foreground">
        {change !== 0 && <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={change > 0 ? "M5 12l5-5 5 5" : "M5 8l5 5 5-5"} /></svg>}
        {change === 0 ? "Same as last month" : `${change > 0 ? "Up" : "Down"} ${Math.abs(change)}% on last month`}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{students.toLocaleString("en-US")} students, {currency}{per} each</p>
    </div>
  );
});
CourseRevenueTile.displayName = "CourseRevenueTile";

export { CourseRevenueTile };

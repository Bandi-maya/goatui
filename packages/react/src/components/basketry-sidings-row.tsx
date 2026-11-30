"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BasketrySidingsRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Courses woven. */
  woven: number;
  /** Courses to weave. */
  courses: number;
}


/** A sidings row. A woven course band for each course to weave, solid with a tick for one woven and an outline band for one waiting, and a line in words (Sidings 5 of 12 courses woven). Counts are props from the bench, display only, nothing is advised. */
const BasketrySidingsRow = React.forwardRef<HTMLDivElement, BasketrySidingsRowProps>(({woven, courses, className, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <ul aria-hidden className="flex flex-wrap gap-1.5">{Array.from({ length: Math.min(courses, 24) }, (_, i) => (<li key={i} className={cn("flex h-7 w-10 items-center justify-center rounded-sm border-2 border-foreground", i < woven ? "bg-foreground text-background" : "bg-card text-foreground")}>{i < woven ? (<svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>) : (<svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="14" height="10" rx="1.5" /><path d="M3 8.3h14 M3 11.6h14" /></svg>)}</li>))}</ul>
      <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Sidings ${woven} of ${courses} ${courses === 1 ? "course" : "courses"} woven`}</p>
    </div>
  );
});
BasketrySidingsRow.displayName = "BasketrySidingsRow";

export { BasketrySidingsRow };

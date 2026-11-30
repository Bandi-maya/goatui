"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface OrienteerCoursesRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Courses on offer. */
  courses: OrienteerCourse[];
}

export interface OrienteerCourse {
  id: string;
  /** Course as written. */
  label: string;
  /** Length in kilometres. */
  km: number;
  /** Controls on the course. */
  controls: number;
}

/** A course summary row. A chip for each course with the name, the length in kilometres and the control count, and a line in words (Courses Red 4.2 km 12 controls, Blue 2.8 km 8 controls). Values are props from the tent, nothing is advised. */
const OrienteerCoursesRow = React.forwardRef<HTMLDivElement, OrienteerCoursesRowProps>(({ courses, className, ...props }, ref) => (
  <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
    <ul aria-hidden className="flex flex-wrap gap-2">{courses.map((c) => (<li key={c.id} className="rounded-md border-2 border-foreground px-2 py-1 text-xs font-semibold text-foreground"><span className="block text-sm font-bold">{c.label}</span><span className="block tabular-nums">{`${c.km} km`}</span><span className="block tabular-nums">{`${c.controls} controls`}</span></li>))}</ul>
    <p role="status" className="mt-2 text-xs font-semibold text-foreground">{`Courses ${courses.map((c) => `${c.label} ${c.km} km ${c.controls} controls`).join(", ")}`}</p>
  </div>
));
OrienteerCoursesRow.displayName = "OrienteerCoursesRow";

export { OrienteerCoursesRow };

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { CheckIcon, ClockIcon } from "../lib/icons";

export interface Course {
  id: string;
  label: string;
  state: "served" | "in-kitchen" | "up-next";
}

const DEFAULT_COURSES: Course[] = [
  { id: "starters", label: "Starters", state: "served" },
  { id: "mains", label: "Mains", state: "in-kitchen" },
  { id: "dessert", label: "Dessert", state: "up-next" },
];

const STATE_META = {
  served: { label: "Served", cls: "bg-success/10 text-success", Icon: CheckIcon },
  "in-kitchen": { label: "In the kitchen", cls: "bg-warning/10 text-warning", Icon: ClockIcon },
  "up-next": { label: "Up next", cls: "bg-primary/10 text-primary", Icon: ClockIcon },
} as const;

/** Per-course progression for a table's order. */
export interface CourseProgressCardProps extends React.HTMLAttributes<HTMLDivElement> {
  table?: string;
  courses?: Course[];
}

export const CourseProgressCard = React.forwardRef<HTMLDivElement, CourseProgressCardProps>(
  function CourseProgressCard(
    { className, table = "Table 7", courses = DEFAULT_COURSES, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <h4 className="font-serif text-lg text-foreground">Your courses</h4>
        <p className="mt-0.5 text-xs text-muted-foreground">{table}</p>
        <div className="mt-3 border-t border-dashed border-border" />
        <ul className="mt-3 space-y-2.5">
          {courses.map((c) => {
            const meta = STATE_META[c.state];
            return (
              <li key={c.id} className="flex items-center justify-between gap-2 text-sm">
                <span className="inline-flex items-center gap-2 text-foreground">
                  <meta.Icon
                    className={cn(
                      "h-3.5 w-3.5",
                      c.state === "served"
                        ? "text-success"
                        : c.state === "in-kitchen"
                          ? "text-warning"
                          : "text-primary"
                    )}
                    aria-hidden="true"
                  />
                  {c.label}
                </span>
                <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", meta.cls)}>
                  {meta.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }
);

export default CourseProgressCard;

"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type CookCourseKind = "cook" | "demo" | "served";

export interface CookCourse {
  id: string;
  /** Course label, for example Starter. */
  course: string;
  /** Dish name. */
  dish: string;
  /** Whether the class cooks it, the chef demonstrates it or it is served. */
  kind: CookCourseKind;
}

export interface CookMenuRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Date text. */
  date: string;
  /** Courses of the day, in order. */
  courses: CookCourse[];
  /** Note from the chef. */
  note?: string;
}

const KW: Record<CookCourseKind, string> = { cook: "You cook it", demo: "Chef demonstrates", served: "Served to you" };

/** A menu of the day row. The date and each course with the dish and how it is handled in words (You cook it, Chef demonstrates, Served to you), with a mark by the dishes you cook. A line counts them (2 of 3 dishes cooked by you). The menu is a prop. */
const CookMenuRow = React.forwardRef<HTMLDivElement, CookMenuRowProps>(({ date, courses, note, className, ...props }, ref) => {
  const n = courses.filter((c) => c.kind === "cook").length;
  return (
    <div ref={ref} className={cn("w-full max-w-md rounded-md border-2 bg-card p-3 border-border", className)} {...props}>
      <p className="text-sm font-semibold text-foreground">Menu, {date}</p>
      <ol className="mt-1 flex flex-col gap-1">{courses.map((c) => <li key={c.id} className="flex items-start justify-between gap-2 text-xs"><span className="min-w-0"><span className="block text-muted-foreground">{c.course}</span><span className="block break-words font-semibold text-foreground">{c.dish}</span></span><span className="inline-flex shrink-0 items-center gap-1 font-semibold text-foreground">{c.kind === "cook" && <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>}{KW[c.kind]}</span></li>)}</ol>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{n} of {courses.length} dishes cooked by you</p>
      {note && <p className="break-words text-xs text-muted-foreground">{note}</p>}
    </div>
  );
});
CookMenuRow.displayName = "CookMenuRow";

export { CookMenuRow };

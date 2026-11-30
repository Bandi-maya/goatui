"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface BarreLoadRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "defaultChecked"> {
  /** Teachers with the classes they teach today. */
  teachers: BarreTeacher[];
  /** Most classes the studio lists for one teacher in a day. */
  maxClasses: number;
}

export interface BarreTeacher {
  id: string;
  /** Teacher as written. */
  name: string;
  /** Classes taught today. */
  classes: number;
}
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
const FRAME = { plain: "border-border", warning: "border-warning", destructive: "border-destructive", success: "border-success" } as const;

/** A teacher day load row. One segment per class a teacher teaches, solid up to the limit and ringed past it, the count in words (4 of 5 classes, Over by 1) and a line that counts the teachers over the limit. Counts and the limit are props from the timetable, nothing is reassigned. */
const BarreLoadRow = React.forwardRef<HTMLDivElement, BarreLoadRowProps>(({ teachers, maxClasses, className, ...props }, ref) => {
  const over = teachers.filter((t) => t.classes > maxClasses).length;
  return (
    <div ref={ref} className={cn("w-full max-w-md", className)} {...props}>
      <ul className="flex flex-col gap-2">
        {teachers.map((t) => { const o = t.classes - maxClasses; return (
          <li key={t.id} className={cn("rounded-md border-2 bg-card p-3", FRAME[o > 0 ? "warning" : "plain"])}>
            <div className="flex items-center justify-between gap-3"><span className="text-sm font-semibold text-foreground">{t.name}</span><span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground">{o > 0 ? <svg aria-hidden viewBox="0 0 20 20" className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5l10 10M15 5L5 15" /></svg> : null}{o > 0 ? `Over by ${o}` : `${t.classes} of ${maxClasses} classes`}</span></div>
            <div aria-hidden className="mt-2 flex gap-1">{Array.from({ length: Math.max(t.classes, maxClasses) }, (_, i) => <span key={i} className={cn("h-3 flex-1 rounded-md border-2", i < t.classes ? (i >= maxClasses ? "border-foreground bg-card" : "border-foreground bg-foreground") : "border-border bg-card")} />)}</div>
          </li>); })}
      </ul>
      <p role="status" className="mt-1 text-xs font-semibold text-foreground">{over === 0 ? `None over the limit of ${maxClasses} classes` : `${plural(over, "teacher")} over the limit of ${maxClasses} classes`}</p>
    </div>
  );
});
BarreLoadRow.displayName = "BarreLoadRow";

export { BarreLoadRow };

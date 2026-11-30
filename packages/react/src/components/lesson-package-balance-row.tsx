"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LessonPackageBalanceRowProps extends Base {
  /** Package name, for example "10 lesson pack". */
  name: string;
  /** Lessons left. */
  left: number;
  /** Lessons in the package. */
  total: number;
}

/** Lesson package balance row. Says N of M lessons left, or Used up. */
export const LessonPackageBalanceRow = React.forwardRef<HTMLDivElement, LessonPackageBalanceRowProps>(({ name, left, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{left} of {total} lessons left</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", left === 0 ? "bg-muted" : left <= 2 ? "bg-warning/20" : "bg-success/15")}>{left === 0 ? "Used up" : left <= 2 ? "Running low" : "Plenty left"}</span>
    </div>
  );
});
LessonPackageBalanceRow.displayName = "LessonPackageBalanceRow";

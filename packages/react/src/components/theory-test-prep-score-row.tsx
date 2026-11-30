"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TheoryTestPrepScoreRowProps extends Base {
  /** Practice set name. */
  set: string;
  /** Correct answers. */
  correct: number;
  /** Questions in the set. */
  total: number;
  /** Correct answers needed to pass. */
  passAt: number;
}

/** Theory test prep score row. Says Pass level or Below pass level. */
export const TheoryTestPrepScoreRow = React.forwardRef<HTMLDivElement, TheoryTestPrepScoreRowProps>(({ set, correct, total, passAt, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? set}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{correct} of {total} correct · pass at {passAt}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", correct >= passAt ? "bg-success/15" : "bg-warning/20")}>{correct >= passAt ? "Pass level" : "Below pass level"}</span>
    </div>
  );
});
TheoryTestPrepScoreRow.displayName = "TheoryTestPrepScoreRow";

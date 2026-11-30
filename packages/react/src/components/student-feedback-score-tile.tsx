"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface StudentFeedbackScoreTileProps extends Base {
  /** Average score out of 5. */
  score: number;
  /** Number of responses. */
  responses: number;
}

/** Student feedback score tile. Says the score out of 5 and the response count. */
export const StudentFeedbackScoreTile = React.forwardRef<HTMLDivElement, StudentFeedbackScoreTileProps>(({ score, responses, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "Student feedback"}</p>
      <p className="m-0 mt-1 text-2xl font-bold tabular-nums text-foreground">{score.toFixed(1)} out of 5</p>
      <p className="m-0 mt-1 text-xs tabular-nums text-muted-foreground">{responses} {responses === 1 ? "response" : "responses"}</p>
    </div>
  );
});
StudentFeedbackScoreTile.displayName = "StudentFeedbackScoreTile";

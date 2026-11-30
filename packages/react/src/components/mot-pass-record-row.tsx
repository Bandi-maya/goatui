"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MotPassRecordRowProps extends Base {
  result: "pass" | "passAdvisory" | "fail";
  /** Test date text. */
  date: string;
}

/** MOT record row. Says Pass, Pass with advisories or Fail. */
export const MotPassRecordRow = React.forwardRef<HTMLDivElement, MotPassRecordRowProps>(({ result, date, className, label, ...props }, ref) => {
  const names = { pass: "Pass", passAdvisory: "Pass with advisories", fail: "Fail" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "MOT result"}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{date}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", result === "pass" ? "bg-success/15" : result === "passAdvisory" ? "bg-warning/20" : "bg-destructive/15")}>{names[result]}</span>
    </div>
  );
});
MotPassRecordRow.displayName = "MotPassRecordRow";

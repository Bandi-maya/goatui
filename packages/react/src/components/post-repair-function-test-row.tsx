"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PostRepairFunctionTestRowProps extends Base {
  /** Test name, for example "Touch response". */
  test: string;
  result: "passed" | "failed" | "notTested";
}

/** Post-repair function test row. Says Passed, Failed or Not tested. */
export const PostRepairFunctionTestRow = React.forwardRef<HTMLDivElement, PostRepairFunctionTestRowProps>(({ test, result, className, label, ...props }, ref) => {
  const names = { passed: "Passed", failed: "Failed", notTested: "Not tested" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 w-0 min-w-0 flex-1 break-words text-sm font-semibold text-foreground">{label ?? test}</p>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", result === "passed" ? "bg-success/15" : result === "failed" ? "bg-destructive/15" : "bg-muted")}>{names[result]}</span>
    </div>
  );
});
PostRepairFunctionTestRow.displayName = "PostRepairFunctionTestRow";

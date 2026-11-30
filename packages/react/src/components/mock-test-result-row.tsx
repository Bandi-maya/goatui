"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MockTestResultRowProps extends Base {
  /** Mock test name. */
  test: string;
  /** Date text. */
  date?: string;
  /** Minor faults. */
  faults: number;
  /** Most faults allowed. */
  faultLimit: number;
}

/** Mock test result row. Says Pass or Fail with the fault count. */
export const MockTestResultRow = React.forwardRef<HTMLDivElement, MockTestResultRowProps>(({ test, date, faults, faultLimit, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? test}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{faults} {faults === 1 ? "fault" : "faults"} · limit {faultLimit}{date ? ` · ${date}` : ""}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", faults <= faultLimit ? "bg-success/15" : "bg-destructive/15")}>{faults <= faultLimit ? "Pass" : "Fail"}</span>
    </div>
  );
});
MockTestResultRow.displayName = "MockTestResultRow";

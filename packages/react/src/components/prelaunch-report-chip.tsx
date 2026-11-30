"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type PrelaunchState = "running" | "passed" | "warnings" | "failed";
export interface PrelaunchReportChipProps extends Base {
  state: PrelaunchState;
  /** Issue count, shown for warnings and failed. */
  issues?: number;
  onOpen?: () => void;
}

const PRE: Record<PrelaunchState, { word: string; cls: string }> = { running: { word: "Pre-launch report running", cls: "bg-muted" }, passed: { word: "Pre-launch report passed", cls: "bg-success/15" }, warnings: { word: "Pre-launch report has warnings", cls: "bg-warning/20" }, failed: { word: "Pre-launch report failed", cls: "bg-destructive/15" } };

/** Pre-launch report status chip. The status is written out. A button when onOpen is set. */
export const PrelaunchReportChip = React.forwardRef<HTMLElement, PrelaunchReportChipProps>(({ state, issues, onOpen, className, label, ...props }, ref) => {
  const cls = cn("box-border inline-flex min-h-8 max-w-full items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-foreground", PRE[state].cls, className);
  const inner = <>{label ?? PRE[state].word}{issues !== undefined && (state === "warnings" || state === "failed") && <span className="tabular-nums text-muted-foreground">{issues} {issues === 1 ? "issue" : "issues"}</span>}</>;
  return onOpen
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onOpen} className={cn(cls, "appearance-none border-0 transition-transform active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{inner}</button>
    : <span ref={ref as React.Ref<HTMLSpanElement>} role="status" className={cls} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{inner}</span>;
});
PrelaunchReportChip.displayName = "PrelaunchReportChip";

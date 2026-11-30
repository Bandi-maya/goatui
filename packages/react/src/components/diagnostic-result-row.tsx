"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export type DiagnosticResult = "pass" | "warn" | "fail";
export interface DiagnosticResultRowProps extends Base {
  test: string;
  result: DiagnosticResult;
  detail?: string;
}

const D: Record<DiagnosticResult, { word: string; cls: string }> = { pass: { word: "Pass", cls: "bg-success/15" }, warn: { word: "Check", cls: "bg-warning/20" }, fail: { word: "Fail", cls: "bg-destructive/15" } };

/** Diagnostic test result with a written verdict. */
export const DiagnosticResultRow = React.forwardRef<HTMLDivElement, DiagnosticResultRowProps>(({ test, result, detail, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? test}</p>
      {detail && <p className="m-0 break-words text-xs text-muted-foreground">{detail}</p>}
    </div>
    <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", D[result].cls)}>{D[result].word}</span>
  </div>
));
DiagnosticResultRow.displayName = "DiagnosticResultRow";

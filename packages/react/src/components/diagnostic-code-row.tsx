"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type DiagnosticSeverity = "low" | "medium" | "high";

export interface DiagnosticCodeRowProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  code?: string;
  meaning?: string;
  severity?: DiagnosticSeverity;
}

const TONE: Record<DiagnosticSeverity, string> = {
  low: "border-success/40 bg-success/10 text-success",
  medium: "border-warning/40 bg-warning/10 text-warning",
  high: "border-destructive/40 bg-destructive/10 text-destructive",
};

/** Diagnostic code row: an engine fault code, what it means, and how serious it is. */
export const DiagnosticCodeRow = React.forwardRef<HTMLDivElement, DiagnosticCodeRowProps>(function DiagnosticCodeRow(
  { className, code = "P0301", meaning = "Cylinder 1 misfire detected", severity = "medium", ...props }, ref
) {
  return (
    <div ref={ref} className={cn("flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0", className)} {...props}>
      <span className="w-16 shrink-0 text-sm font-bold tabular-nums text-foreground">{code}</span>
      <p className="min-w-0 flex-1 break-words text-sm text-foreground">{meaning}</p>
      <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium capitalize", TONE[severity])}>{severity}</span>
    </div>
  );
});

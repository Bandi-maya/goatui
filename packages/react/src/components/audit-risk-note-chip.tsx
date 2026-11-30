"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AuditRiskNoteChipProps extends Base {
  level: "low" | "medium" | "high";
}

/** Audit risk note chip. Says Low, Medium or High audit risk. */
export const AuditRiskNoteChip = React.forwardRef<HTMLSpanElement, AuditRiskNoteChipProps>(({ level, className, label, ...props }, ref) => {
  const text = { low: "Low audit risk", medium: "Medium audit risk", high: "High audit risk" } as const;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold text-foreground", level === "low" ? "bg-success/15" : level === "medium" ? "bg-warning/20" : "bg-destructive/15", className)} {...props}>{label ?? text[level]}</span>
  );
});
AuditRiskNoteChip.displayName = "AuditRiskNoteChip";

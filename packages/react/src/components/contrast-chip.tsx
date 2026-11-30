"use client";

import * as React from "react";
import { contrastRatio } from "../lib/theme-kit";
import { cn } from "../lib/utils";

export interface ContrastChipProps {
  foreground: string;
  background: string;
  /** Text size context. Large text needs 3:1 for AA. Default false. */
  large?: boolean;
  className?: string;
}

/** Chip showing the WCAG contrast ratio of two hex colors with an AA or AAA result. */
function ContrastChip({ foreground, background, large, className }: ContrastChipProps) {
  const r = contrastRatio(foreground, background);
  const aa = large ? 3 : 4.5, aaa = large ? 4.5 : 7;
  const grade = r === null ? "Invalid color" : r >= aaa ? "AAA" : r >= aa ? "AA" : "Fail";
  return (
    <span role="status" aria-label={r === null ? "Contrast unavailable, invalid color" : `Contrast ${r.toFixed(2)} to 1, ${grade}`} className={cn("inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm text-foreground", className)}>
      <span aria-hidden="true" className="flex size-5 items-center justify-center rounded-full border border-border text-[10px] font-bold" style={{ color: foreground, background }}>Aa</span>
      <span className="tabular-nums">{r === null ? "n/a" : `${r.toFixed(2)}:1`}</span>
      <strong className={cn(grade === "Fail" || r === null ? "text-destructive" : "text-success")}>{grade}</strong>
    </span>
  );
}

export { ContrastChip };

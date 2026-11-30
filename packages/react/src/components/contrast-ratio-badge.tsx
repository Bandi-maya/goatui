"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { contrastRatio, wcagLevel } from "../lib/contrast";

export interface ContrastRatioBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Text color as #rgb or #rrggbb. */
  foreground: string;
  /** Background color as #rgb or #rrggbb. */
  background: string;
  /** Large text (18pt, or 14pt bold) has lower limits. Default false. */
  large?: boolean;
  /** Show a sample swatch. Default true. */
  swatch?: boolean;
}

/** Shows the WCAG contrast ratio of two colors and whether it passes AA or AAA for normal or large text. The result is words and a mark (Pass AA, Fail), not just color. Bad color input shows "Invalid color". */
export function ContrastRatioBadge({ foreground, background, large = false, swatch = true, className, ...props }: ContrastRatioBadgeProps) {
  const ratio = contrastRatio(foreground, background);
  const level = ratio === null ? null : wcagLevel(ratio, large);
  const text = ratio === null ? "Invalid color" : `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`;
  return (
    <span className={cn("inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-medium text-card-foreground", className)} {...props}>
      {swatch && ratio !== null && <span aria-hidden className="inline-flex size-5 items-center justify-center rounded border border-border text-[11px] font-bold" style={{ color: foreground, background }}>Aa</span>}
      <span className="tabular-nums">{text}</span>
      {level && <span className={cn("inline-flex items-center gap-1", level === "fail" ? "text-destructive" : "text-foreground")}><span aria-hidden>{level === "fail" ? "\u2715" : "\u2713"}</span>{level === "fail" ? "Fail" : `Pass ${level}`}<span className="sr-only"> for {large ? "large" : "normal"} text</span></span>}
    </span>
  );
}

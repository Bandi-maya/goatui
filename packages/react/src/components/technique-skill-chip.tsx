"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TechniqueSkillChipProps extends Base {
  technique: string;
  /** True when the maker already knows it. */
  known: boolean;
}

/** Technique chip for a pattern. Says Know it or To learn. */
export const TechniqueSkillChip = React.forwardRef<HTMLSpanElement, TechniqueSkillChipProps>(({ technique, known, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-7 items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs text-foreground", known ? "border-border bg-muted" : "border-warning bg-warning/15", className)} {...props}>
    <span className="font-semibold">{label ?? technique}</span><span className="text-muted-foreground">{known ? "Know it" : "To learn"}</span>
  </span>
));
TechniqueSkillChip.displayName = "TechniqueSkillChip";

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TeachTimeChipProps extends Base {
  /** Minutes to teach the rules. */
  minutes: number;
}

/** Teach time chip. Says how long the rules take to explain. */
export const TeachTimeChip = React.forwardRef<HTMLSpanElement, TeachTimeChipProps>(({ minutes, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex h-7 items-center rounded-full bg-muted px-3 text-xs font-semibold tabular-nums text-foreground", className)} {...props}>{label ?? (minutes <= 5 ? `Quick to teach, ${minutes} min` : `Teach time ${minutes} min`)}</span>
));
TeachTimeChip.displayName = "TeachTimeChip";

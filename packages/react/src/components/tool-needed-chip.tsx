"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ToolNeededChipProps extends Base {
  tool: string;
  /** True when the maker already owns it. */
  owned: boolean;
}

/** Tool chip that says Have or Need in words. */
export const ToolNeededChip = React.forwardRef<HTMLSpanElement, ToolNeededChipProps>(({ tool, owned, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex h-7 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold text-foreground", owned ? "border-border bg-muted" : "border-warning bg-warning/15", className)} {...props}>
    <span>{label ?? tool}</span><span className="font-normal text-muted-foreground">{owned ? "Have" : "Need"}</span>
  </span>
));
ToolNeededChip.displayName = "ToolNeededChip";

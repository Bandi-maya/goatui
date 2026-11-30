"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface NewcomerFriendlyTagChipProps extends Base {
  /** True when the game suits first-time players. */
  friendly: boolean;
}

/** Newcomer tag. Says Newcomer friendly or For experienced players. */
export const NewcomerFriendlyTagChip = React.forwardRef<HTMLSpanElement, NewcomerFriendlyTagChipProps>(({ friendly, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold text-foreground", friendly ? "bg-success/15" : "bg-muted", className)} {...props}>{label ?? (friendly ? "Newcomer friendly" : "For experienced players")}</span>
));
NewcomerFriendlyTagChip.displayName = "NewcomerFriendlyTagChip";

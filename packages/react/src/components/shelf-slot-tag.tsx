"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface ShelfSlotTagProps extends Base {
  /** Shelf name, for example "B". */
  shelf: string;
  /** Slot number on the shelf, one-based. */
  slotNumber: number;
}

/** Shelf and slot tag for a game box. */
export const ShelfSlotTag = React.forwardRef<HTMLSpanElement, ShelfSlotTagProps>(({ shelf, slotNumber, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex h-7 items-center rounded-md border border-border bg-card px-2 text-xs font-semibold tabular-nums text-foreground", className)} {...props}>{label ?? `Shelf ${shelf}, slot ${slotNumber}`}</span>
));
ShelfSlotTag.displayName = "ShelfSlotTag";

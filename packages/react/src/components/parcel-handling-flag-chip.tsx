"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export type ParcelHandlingFlag = "fragile" | "keep-dry" | "this-way-up" | "heavy";

export interface ParcelHandlingFlagChipProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "title"> {
  flag?: ParcelHandlingFlag;
}

const CONFIG: Record<ParcelHandlingFlag, { label: string; tone: string }> = {
  fragile: { label: "Fragile", tone: "border-destructive/40 bg-destructive/10 text-destructive" },
  "keep-dry": { label: "Keep dry", tone: "border-primary/40 bg-primary/10 text-primary" },
  "this-way-up": { label: "This way up", tone: "border-warning/40 bg-warning/10 text-warning" },
  heavy: { label: "Heavy, two person lift", tone: "border-border bg-muted text-foreground" },
};

/** Parcel handling flag chip: a handling instruction printed on the parcel. */
export const ParcelHandlingFlagChip = React.forwardRef<HTMLSpanElement, ParcelHandlingFlagChipProps>(function ParcelHandlingFlagChip(
  { className, flag = "fragile", ...props }, ref
) {
  const c = CONFIG[flag];
  return (
    <span ref={ref} className={cn("inline-flex max-w-full items-center rounded-full border px-2.5 py-1 text-xs font-medium", c.tone, className)} {...props}>
      <span className="break-words">{c.label}</span>
    </span>
  );
});

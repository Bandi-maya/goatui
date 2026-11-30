"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GalleryExpiryCountdownChipProps extends Base {
  /** Days until the gallery closes. Negative once closed. */
  daysLeft: number;
}

/** Gallery expiry countdown chip. Says Gallery open N days, Closes today or Gallery closed. */
export const GalleryExpiryCountdownChip = React.forwardRef<HTMLSpanElement, GalleryExpiryCountdownChipProps>(({ daysLeft, className, label, ...props }, ref) => {
  const text = daysLeft < 0 ? "Gallery closed" : daysLeft === 0 ? "Gallery closes today" : `Gallery open ${daysLeft} ${daysLeft === 1 ? "more day" : "more days"}`;
  return (
    <span ref={ref} className={cn("inline-flex h-6 items-center rounded-full px-2 text-xs font-semibold tabular-nums text-foreground", daysLeft < 0 ? "bg-muted" : daysLeft <= 7 ? "bg-warning/20" : "bg-primary/10", className)} {...props}>{label ?? text}</span>
  );
});
GalleryExpiryCountdownChip.displayName = "GalleryExpiryCountdownChip";

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

export interface SeatSectionChipProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect"> {
  section: string;
  row?: string;
  seat?: string;
  /** Adds the word Accessible so it is not carried by an icon alone. */
  accessible?: boolean;
}

/** Compact seat chip: section, row and seat in words. */
export const SeatSectionChip = React.forwardRef<HTMLSpanElement, SeatSectionChipProps>(({ section, row, seat, accessible, className, label, ...props }, ref) => {
  const parts = [`Sec ${section}`, row && `Row ${row}`, seat && `Seat ${seat}`].filter(Boolean) as string[];
  return <span ref={ref} aria-label={label} className={cn("box-border inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-muted px-3 text-xs font-semibold tabular-nums text-foreground", className)} {...(props as React.HTMLAttributes<HTMLSpanElement>)}>{parts.join(" \u00b7 ")}{accessible && <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[11px] text-primary">Accessible</span>}</span>;
});
SeatSectionChip.displayName = "SeatSectionChip";

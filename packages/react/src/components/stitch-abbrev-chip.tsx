"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface StitchAbbrevChipProps extends Base {
  /** Short form, for example "k2tog". */
  abbr: string;
  /** Full meaning, for example "knit two together". */
  meaning: string;
}

/** Stitch abbreviation chip. The meaning is always shown next to the short form. */
export const StitchAbbrevChip = React.forwardRef<HTMLSpanElement, StitchAbbrevChipProps>(({ abbr, meaning, className, label, ...props }, ref) => (
  <span ref={ref} className={cn("inline-flex min-h-7 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-0.5 text-xs text-foreground", className)} {...props}>
    <span className="font-bold">{label ?? abbr}</span><span className="text-muted-foreground">{meaning}</span>
  </span>
));
StitchAbbrevChip.displayName = "StitchAbbrevChip";

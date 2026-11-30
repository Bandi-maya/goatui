"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface YarnGaugeSwatchRowProps extends Base {
  /** Stitches counted over the swatch width. */
  stitches: number;
  /** Rows counted over the swatch height. */
  rows: number;
  /** Swatch size text, default "10 cm". */
  over?: string;
  /** Stitches the pattern asks for over the same width. */
  patternStitches?: number;
}

/** Yarn gauge row. Says whether the swatch matches the pattern, in words. */
export const YarnGaugeSwatchRow = React.forwardRef<HTMLDivElement, YarnGaugeSwatchRowProps>(({ stitches, rows, over = "10 cm", patternStitches, className, label, ...props }, ref) => {
  const diff = patternStitches === undefined ? 0 : stitches - patternStitches;
  const verdict = patternStitches === undefined ? null : diff === 0 ? "Matches pattern" : diff > 0 ? `${diff} ${diff === 1 ? "stitch" : "stitches"} tighter than pattern` : `${-diff} ${diff === -1 ? "stitch" : "stitches"} looser than pattern`;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold tabular-nums text-foreground">{label ?? "Gauge"}: {stitches} sts x {rows} rows</p>
        <p className="m-0 text-xs text-muted-foreground">over {over}</p>
      </div>
      {verdict && <span className={cn("inline-flex min-h-6 shrink-0 items-center rounded-full px-2 py-0.5 text-xs font-semibold text-foreground", diff === 0 ? "bg-success/15" : "bg-warning/20")}>{verdict}</span>}
    </div>
  );
});
YarnGaugeSwatchRow.displayName = "YarnGaugeSwatchRow";

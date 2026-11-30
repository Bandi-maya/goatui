"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface FastenerSizeRowProps extends Base {
  /** Fastener type, for example "Wood screw". */
  fastener: string;
  /** Size text, for example "#8 x 40 mm". */
  size: string;
  count: number;
  /** Where it goes, or a pilot hole note. */
  note?: string;
}

/** Fastener size row with a count. */
export const FastenerSizeRow = React.forwardRef<HTMLDivElement, FastenerSizeRowProps>(({ fastener, size, count, note, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1">
      <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? fastener}</p>
      <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{size}{note ? ` \u00b7 ${note}` : ""}</p>
    </div>
    <p className="m-0 shrink-0 text-sm font-bold tabular-nums text-foreground">x {count}</p>
  </div>
));
FastenerSizeRow.displayName = "FastenerSizeRow";

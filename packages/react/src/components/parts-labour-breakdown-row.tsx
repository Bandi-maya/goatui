"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PartsLabourBreakdownRowProps extends Base {
  /** Parts total text. */
  parts: string;
  /** Labour total text. */
  labour: string;
  /** Total text. */
  total: string;
}

/** Parts and labour breakdown row with a total. */
export const PartsLabourBreakdownRow = React.forwardRef<HTMLDivElement, PartsLabourBreakdownRowProps>(({ parts, labour, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border w-full max-w-lg rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <p className="m-0 text-xs text-muted-foreground">{label ?? "Parts and labour"}</p>
      <dl className="m-0 mt-1 grid grid-cols-[1fr_auto] gap-x-3 gap-y-1 text-sm tabular-nums">
        <dt className="text-muted-foreground">Parts</dt><dd className="m-0 text-right text-foreground">{parts}</dd>
        <dt className="text-muted-foreground">Labour</dt><dd className="m-0 text-right text-foreground">{labour}</dd>
        <dt className="font-semibold text-foreground">Total</dt><dd className="m-0 text-right font-bold text-foreground">{total}</dd>
      </dl>
    </div>
  );
});
PartsLabourBreakdownRow.displayName = "PartsLabourBreakdownRow";

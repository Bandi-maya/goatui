"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RepairQuoteByPartRowProps extends Base {
  /** Part name, for example "Screen". */
  part: string;
  /** Part price text. */
  partPrice: string;
  /** Labour price text. */
  labour: string;
  /** Line total text, worked out by the shop system. */
  total: string;
}

/** Repair quote by part. Shows part, labour and the total as given. */
export const RepairQuoteByPartRow = React.forwardRef<HTMLDivElement, RepairQuoteByPartRowProps>(({ part, partPrice, labour, total, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? part}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Part {partPrice} · labour {labour}</p>
      </div>
      <span className="shrink-0 text-base font-bold tabular-nums text-foreground">{total}</span>
    </div>
  );
});
RepairQuoteByPartRow.displayName = "RepairQuoteByPartRow";

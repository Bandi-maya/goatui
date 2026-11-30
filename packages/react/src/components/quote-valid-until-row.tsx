"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface QuoteValidUntilRowProps extends Base {
  /** Quote total text. */
  total: string;
  /** Valid until text. */
  validUntil: string;
  expired: boolean;
}

/** Quote row. Says Quote valid or Quote expired with the date. */
export const QuoteValidUntilRow = React.forwardRef<HTMLDivElement, QuoteValidUntilRowProps>(({ total, validUntil, expired, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? total}</p>
        <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">Valid until {validUntil}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", expired ? "bg-muted" : "bg-success/15")}>{expired ? "Quote expired" : "Quote valid"}</span>
    </div>
  );
});
QuoteValidUntilRow.displayName = "QuoteValidUntilRow";

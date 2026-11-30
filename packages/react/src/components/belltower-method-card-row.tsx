"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BelltowerMethodCardRowProps extends Base {
  /** Method card text, as given. */
  method: string;
  /** Whether learned. */
  learned: boolean;
}

/** Method card row. Says Learned or Not learned. */
export const BelltowerMethodCardRow = React.forwardRef<HTMLDivElement, BelltowerMethodCardRowProps>(({ method, learned, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Method card"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{method}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", learned ? "bg-success/15" : "bg-muted")}>{learned ? "Learned" : "Not learned"}</span>
    </div>
  );
});
BelltowerMethodCardRow.displayName = "BelltowerMethodCardRow";

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PartsOnOrderEtaRowProps extends Base {
  part: string;
  /** Expected arrival text, for example "Thu, Mar 6". */
  eta?: string;
  status: "ordered" | "shipped" | "arrived";
}

/** Parts on order row. Says Ordered, Shipped or Arrived with the expected date. */
export const PartsOnOrderEtaRow = React.forwardRef<HTMLDivElement, PartsOnOrderEtaRowProps>(({ part, eta, status, className, label, ...props }, ref) => {
  const names = { ordered: "Ordered", shipped: "Shipped", arrived: "Arrived" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? part}</p>
        {eta && status !== "arrived" && <p className="m-0 text-xs tabular-nums text-muted-foreground">Expected {eta}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "arrived" ? "bg-success/15" : status === "shipped" ? "bg-primary/10" : "bg-muted")}>{names[status]}</span>
    </div>
  );
});
PartsOnOrderEtaRow.displayName = "PartsOnOrderEtaRow";

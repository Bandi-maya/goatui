"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface LoafInvoiceCycleRowProps extends Base {
  cycle: "weekly" | "monthly" | "perDelivery";
}

/** Invoice cycle row. Says Weekly, Monthly or Per delivery. */
export const LoafInvoiceCycleRow = React.forwardRef<HTMLDivElement, LoafInvoiceCycleRowProps>(({ cycle, className, label, ...props }, ref) => {
  const names = { weekly: "Weekly", monthly: "Monthly", perDelivery: "Per delivery" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Invoice cycle"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{names[cycle]}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", "bg-muted")}>{"Invoice"}</span>
    </div>
  );
});
LoafInvoiceCycleRow.displayName = "LoafInvoiceCycleRow";

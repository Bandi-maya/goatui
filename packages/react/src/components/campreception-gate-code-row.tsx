"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CampreceptionGateCodeRowProps extends Base {
  /** Gate code text, as given. */
  gatecode: string;
  /** Whether changed. */
  changed: boolean;
}

/** Gate code row. Says Changed or Not changed. */
export const CampreceptionGateCodeRow = React.forwardRef<HTMLDivElement, CampreceptionGateCodeRowProps>(({ gatecode, changed, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Gate code"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{gatecode}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", changed ? "bg-success/15" : "bg-muted")}>{changed ? "Changed" : "Not changed"}</span>
    </div>
  );
});
CampreceptionGateCodeRow.displayName = "CampreceptionGateCodeRow";

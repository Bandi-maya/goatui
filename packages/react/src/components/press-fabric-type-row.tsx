"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PressFabricTypeRowProps extends Base {
  /** Fabric text, as given. */
  fabric: string;
  /** Whether tested. */
  tested: boolean;
}

/** Fabric type row. Says Tested or Not tested. */
export const PressFabricTypeRow = React.forwardRef<HTMLDivElement, PressFabricTypeRowProps>(({ fabric, tested, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Fabric"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{fabric}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", tested ? "bg-success/15" : "bg-muted")}>{tested ? "Tested" : "Not tested"}</span>
    </div>
  );
});
PressFabricTypeRow.displayName = "PressFabricTypeRow";

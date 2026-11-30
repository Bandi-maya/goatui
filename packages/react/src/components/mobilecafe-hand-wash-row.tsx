"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface MobilecafeHandWashRowProps extends Base {
  /** Hand wash text, as given. */
  soap: string;
  /** Whether stocked. */
  stocked: boolean;
}

/** Hand wash row. Says Stocked or Short. */
export const MobilecafeHandWashRow = React.forwardRef<HTMLDivElement, MobilecafeHandWashRowProps>(({ soap, stocked, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Hand wash"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{soap}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", stocked ? "bg-success/15" : "bg-muted")}>{stocked ? "Stocked" : "Short"}</span>
    </div>
  );
});
MobilecafeHandWashRow.displayName = "MobilecafeHandWashRow";

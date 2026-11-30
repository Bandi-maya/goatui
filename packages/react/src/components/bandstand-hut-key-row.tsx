"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface BandstandHutKeyRowProps extends Base {
  /** Hut key text, as given. */
  hutKey: string;
  /** Whether signed out. */
  signedOut: boolean;
}

/** Hut key row. Says Signed out or Returned. */
export const BandstandHutKeyRow = React.forwardRef<HTMLDivElement, BandstandHutKeyRowProps>(({ hutKey, signedOut, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Hut key"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{hutKey}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", signedOut ? "bg-success/15" : "bg-muted")}>{signedOut ? "Signed out" : "Returned"}</span>
    </div>
  );
});
BandstandHutKeyRow.displayName = "BandstandHutKeyRow";

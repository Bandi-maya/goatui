"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface CinemakioskKioskScreenRowProps extends Base {
  /** Kiosk screen text, as given. */
  kiosk: string;
  /** Whether online. */
  online: boolean;
}

/** Kiosk screen row. Says Online or Offline. */
export const CinemakioskKioskScreenRow = React.forwardRef<HTMLDivElement, CinemakioskKioskScreenRowProps>(({ kiosk, online, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 text-xs text-muted-foreground">{label ?? "Kiosk screen"}</p>
        <p className="m-0 break-words text-sm font-semibold text-foreground">{kiosk}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", online ? "bg-success/15" : "bg-muted")}>{online ? "Online" : "Offline"}</span>
    </div>
  );
});
CinemakioskKioskScreenRow.displayName = "CinemakioskKioskScreenRow";

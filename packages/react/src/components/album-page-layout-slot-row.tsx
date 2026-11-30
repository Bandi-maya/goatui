"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface AlbumPageLayoutSlotRowProps extends Base {
  /** Page number, starting at 1. */
  page: number;
  /** Layout name, for example "Two photos". */
  layout: string;
  /** Photos placed on the page. */
  placed: number;
  /** Photo slots on the page. */
  slots: number;
}

/** Album page layout slot row. Says Full or Needs photos. */
export const AlbumPageLayoutSlotRow = React.forwardRef<HTMLDivElement, AlbumPageLayoutSlotRowProps>(({ page, layout, placed, slots, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? `Page ${page}, ${layout}`}</p>
        <p className="m-0 text-xs tabular-nums text-muted-foreground">{placed} of {slots} {slots === 1 ? "photo" : "photos"} placed</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", placed >= slots ? "bg-success/15" : "bg-warning/20")}>{placed >= slots ? "Full" : "Needs photos"}</span>
    </div>
  );
});
AlbumPageLayoutSlotRow.displayName = "AlbumPageLayoutSlotRow";

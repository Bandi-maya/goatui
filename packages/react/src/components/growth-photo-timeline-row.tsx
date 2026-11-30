"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface GrowthPhotoTimelineRowProps extends Base {
  /** Date text passed in. */
  date: string;
  note: string;
  /** Height text, for example "32 cm". */
  height?: string;
  src?: string;
  /** Last row, no connector below. */
  last?: boolean;
}

/** One growth log entry with a photo, date, height and note, joined by a vertical line. */
export const GrowthPhotoTimelineRow = React.forwardRef<HTMLLIElement, GrowthPhotoTimelineRowProps>(({ date, note, height, src, last, className, label, ...props }, ref) => (
  <li ref={ref} className={cn("box-border flex w-full max-w-lg list-none gap-3", className)} {...(props as React.HTMLAttributes<HTMLLIElement>)}>
    <div className="flex w-3 shrink-0 flex-col items-center" aria-hidden><span className="mt-1.5 h-3 w-3 rounded-full bg-primary" />{!last && <span className="w-px flex-1 bg-border" />}</div>
    <div className="box-border flex w-0 min-w-0 flex-1 gap-3 pb-4">
      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">{src && <img src={src} alt="" className="h-full w-full object-cover" />}</div>
      <div className="min-w-0 flex-1"><p className="m-0 text-xs text-muted-foreground">{date}{height ? ` \u00b7 ${height}` : ""}</p><p className="m-0 text-sm font-semibold text-foreground">{label ?? note}</p></div>
    </div>
  </li>
));
GrowthPhotoTimelineRow.displayName = "GrowthPhotoTimelineRow";

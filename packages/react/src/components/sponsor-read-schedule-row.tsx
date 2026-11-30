"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface SponsorReadScheduleRowProps extends Base {
  sponsor: string;
  position: "pre-roll" | "mid-roll" | "post-roll";
  /** Episode text. */
  episode?: string;
  /** True once the read has aired. */
  read: boolean;
}

/** Sponsor read schedule row. Says the position and Read or To read. */
export const SponsorReadScheduleRow = React.forwardRef<HTMLDivElement, SponsorReadScheduleRowProps>(({ sponsor, position, episode, read, className, label, ...props }, ref) => {
  const names = { "pre-roll": "Pre-roll", "mid-roll": "Mid-roll", "post-roll": "Post-roll" } as const;
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? sponsor}</p>
        <p className="m-0 break-words text-xs text-muted-foreground">{names[position]}{episode ? ` · ${episode}` : ""}</p>
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", read ? "bg-success/15" : "bg-warning/20")}>{read ? "Read" : "To read"}</span>
    </div>
  );
});
SponsorReadScheduleRow.displayName = "SponsorReadScheduleRow";

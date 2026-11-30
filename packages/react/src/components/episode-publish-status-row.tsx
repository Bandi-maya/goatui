"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface EpisodePublishStatusRowProps extends Base {
  title: string;
  status: "draft" | "scheduled" | "published";
  /** Date text for scheduled or published, for example "Mar 12, 8 am". */
  when?: string;
}

/** Episode publish status row. Says Draft, Scheduled or Published. */
export const EpisodePublishStatusRow = React.forwardRef<HTMLDivElement, EpisodePublishStatusRowProps>(({ title, status, when, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? title}</p>
        {when && <p className="m-0 text-xs tabular-nums text-muted-foreground">{when}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground", status === "published" ? "bg-success/15" : status === "scheduled" ? "bg-primary/10" : "bg-muted")}>{status === "published" ? "Published" : status === "scheduled" ? "Scheduled" : "Draft"}</span>
    </div>
  );
});
EpisodePublishStatusRow.displayName = "EpisodePublishStatusRow";

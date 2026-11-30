"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface NoticePostedRowProps extends Base {
  posted: boolean;
  /** Where the notice is, for example "Lamp post on Mill Lane". */
  where?: string;
  /** Date text. */
  date?: string;
}

/** Notice posted row. Says Posted or Not yet posted. */
export const NoticePostedRow = React.forwardRef<HTMLDivElement, NoticePostedRowProps>(({ posted, where, date, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? "Site notice"}</p>
        {(where || date) && <p className="m-0 break-words text-xs tabular-nums text-muted-foreground">{[where, date].filter(Boolean).join(" · ")}</p>}
      </div>
      <span className={cn("inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold text-foreground tabular-nums", posted ? "bg-success/15" : "bg-muted")}>{posted ? "Posted" : "Not yet posted"}</span>
    </div>
  );
});
NoticePostedRow.displayName = "NoticePostedRow";

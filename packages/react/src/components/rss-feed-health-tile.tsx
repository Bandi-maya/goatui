"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface RssFeedHealthTileProps extends Base {
  status: "healthy" | "warning" | "broken";
  /** Number of issues found. */
  issues?: number;
  /** Last check text, for example "10 min ago". */
  checked?: string;
}

/** RSS feed health tile. Says Feed healthy, Feed has warnings or Feed broken. */
export const RssFeedHealthTile = React.forwardRef<HTMLDivElement, RssFeedHealthTileProps>(({ status, issues, checked, className, label, ...props }, ref) => {
  const text = { healthy: "Feed healthy", warning: "Feed has warnings", broken: "Feed broken" } as const;
  return (
    <div ref={ref} className={cn("box-border w-full max-w-[14rem] rounded-xl border border-border bg-card p-3", className)} {...props}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{label ?? "RSS feed"}</p>
      <p className="m-0 mt-1 flex items-center gap-2 text-base font-bold text-foreground">
        <span aria-hidden className={cn("h-2.5 w-2.5 shrink-0 rounded-full", status === "healthy" ? "bg-success" : status === "warning" ? "bg-warning" : "bg-destructive")} />
        {text[status]}
      </p>
      {(issues !== undefined || checked) && <p className="m-0 text-xs tabular-nums text-muted-foreground">{[issues !== undefined ? `${issues} ${issues === 1 ? "issue" : "issues"}` : null, checked ? `Checked ${checked}` : null].filter(Boolean).join(" · ")}</p>}
    </div>
  );
});
RssFeedHealthTile.displayName = "RssFeedHealthTile";

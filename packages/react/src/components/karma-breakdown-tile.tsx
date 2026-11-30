"use client";

import * as React from "react";
import { cn } from "../lib/utils";

/** Karma split between posts and comments, with proportional bar. */
export interface KarmaBreakdownTileProps extends React.HTMLAttributes<HTMLDivElement> {
  username?: string;
  postKarma?: number;
  commentKarma?: number;
}

export const KarmaBreakdownTile = React.forwardRef<HTMLDivElement, KarmaBreakdownTileProps>(
  function KarmaBreakdownTile(
    { className, username = "priya.codes", postKarma = 3240, commentKarma = 8912, ...props },
    ref
  ) {
    const total = postKarma + commentKarma;
    const postPct = total > 0 ? Math.round((postKarma / total) * 100) : 0;

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-lg text-foreground">{username}</h4>
          <span className="text-sm font-semibold text-primary tabular-nums">
            {total.toLocaleString("en-IN")} karma
          </span>
        </div>
        <div
          role="img"
          aria-label={`Post karma ${postPct} percent, comment karma ${100 - postPct} percent`}
          className="mt-3 flex h-2 overflow-hidden rounded-full"
        >
          <span className="bg-primary" style={{ width: `${postPct}%` }} />
          <span className="bg-warning" style={{ width: `${100 - postPct}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Posts <span className="font-medium text-foreground tabular-nums">{postKarma.toLocaleString("en-IN")}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-warning" aria-hidden="true" />
            Comments <span className="font-medium text-foreground tabular-nums">{commentKarma.toLocaleString("en-IN")}</span>
          </span>
        </div>
      </div>
    );
  }
);

export default KarmaBreakdownTile;

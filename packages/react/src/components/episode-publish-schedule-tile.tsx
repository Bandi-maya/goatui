"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface EpisodePublishScheduleTileProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  date?: string;
  time?: string;
  countdown?: string;
  platformCount?: number;
}

/** Episode publish schedule tile: when the episode goes live and on how many platforms. */
export const EpisodePublishScheduleTile = React.forwardRef<HTMLDivElement, EpisodePublishScheduleTileProps>(function EpisodePublishScheduleTile(
  { className, date = "Tue, 9 Dec", time = "6:00 AM", countdown = "in 10 days", platformCount = 5, ...props }, ref
) {
  return (
    <div ref={ref} className={cn("w-full max-w-sm rounded-lg border border-border bg-card p-3.5", className)} {...props}>
      <p className="text-xs font-medium text-muted-foreground">Goes live</p>
      <p className="text-xl font-semibold tabular-nums text-foreground">{date}, {time}</p>
      <p className="mt-1 text-xs text-muted-foreground"><span className="font-medium text-primary">{countdown}</span> · <span className="tabular-nums">{platformCount}</span> platforms</p>
    </div>
  );
});

"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

const num = (n: number, locale: string) => new Intl.NumberFormat(locale).format(n);
export interface LeaderboardRankRowProps extends Omit<LoaderBaseProps, "children" | "onChange" | "title"> {
  rank: number;
  name: string;
  src?: string;
  points: number;
  /** Rank change since last period. Positive moved up. */
  change?: number;
  /** The signed in member. */
  isYou?: boolean;
  locale?: string;
}

/** Leaderboard line with rank, avatar, points and rank change. The change is also stated in text for screen readers. */
export const LeaderboardRankRow = React.forwardRef<HTMLDivElement, LeaderboardRankRowProps>(({ rank, name, src, points, change = 0, isYou, locale = "en-US", className, label, ...props }, ref) => (
  <div ref={ref} aria-current={isYou ? "true" : undefined} className={cn("box-border flex w-full max-w-md items-center gap-3 rounded-xl px-3 py-2", isYou ? "border border-primary bg-primary/10" : "border border-transparent", className)} {...props}>
    <span className="w-6 shrink-0 text-center text-sm font-bold tabular-nums text-foreground"><span className="sr-only">Rank </span>{rank}</span>
    {src ? <img src={src} alt="" className="block h-8 w-8 shrink-0 rounded-full border border-border bg-muted object-cover" /> : <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">{name.slice(0, 1).toUpperCase()}</span>}
    <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">{label ?? name}{isYou && <span className="ml-1.5 text-xs font-normal text-muted-foreground">(you)</span>}</span>
    <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{num(points, locale)}</span>
    <span className={cn("w-8 shrink-0 text-right text-xs tabular-nums", change > 0 ? "text-success" : change < 0 ? "text-destructive" : "text-muted-foreground")}><span aria-hidden>{change > 0 ? "\u25B2" : change < 0 ? "\u25BC" : "-"}{change !== 0 && Math.abs(change)}</span><span className="sr-only">{change > 0 ? `Up ${change}` : change < 0 ? `Down ${Math.abs(change)}` : "No change"}</span></span>
  </div>
));
LeaderboardRankRow.displayName = "LeaderboardRankRow";

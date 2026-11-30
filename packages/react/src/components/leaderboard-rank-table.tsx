"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { ChevronUpIcon, ChevronDownIcon } from "../lib/table-shared";

export interface LeaderboardEntry {
  name: string;
  handle?: string;
  score: number;
  /** Signed rank change for the period. */
  trend: number;
}

export interface LeaderboardRankTableProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: LeaderboardEntry[];
  /** Top N ranks get medal styling; default 3. */
  medalRanks?: number;
  scoreLabel?: string;
  trendLabel?: string;
}

const DEMO_ENTRIES: LeaderboardEntry[] = [
  { name: "Asha Verma", handle: "@asha", score: 2841, trend: 3 },
  { name: "Rohan Iyer", handle: "@rohan", score: 2712, trend: 1 },
  { name: "Meera Nair", handle: "@meera", score: 2590, trend: -2 },
  { name: "Dev Kulkarni", handle: "@dev", score: 2404, trend: 4 },
  { name: "Sana Sheikh", handle: "@sana", score: 2388, trend: -1 },
];

/** Ranked leaderboard with medal styling on the top rows and score deltas. */
const LeaderboardRankTable = React.forwardRef<HTMLDivElement, LeaderboardRankTableProps>(
  ({ entries = DEMO_ENTRIES, medalRanks = 3, scoreLabel = "Score", trendLabel = "7d", className, ...props }, ref) => {
    const ranked = React.useMemo(() => [...entries].sort((a, b) => b.score - a.score), [entries]);
    return (
      <div ref={ref} className={cn("w-full rounded-xl border border-border bg-card p-2", className)} {...props}>
        <div className="grid grid-cols-[2.5rem_1fr_auto_auto] items-center gap-2 px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          <span>Rank</span>
          <span>Builder</span>
          <span className="text-right">{scoreLabel}</span>
          <span className="w-14 text-right">{trendLabel}</span>
        </div>
        <div className="grid gap-1">
          {ranked.map((l, i) => (
            <div
              key={l.handle ?? l.name}
              className="grid grid-cols-[2.5rem_1fr_auto_auto] items-center gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-muted/40"
            >
              <span
                className={cn(
                  "grid size-7 place-items-center rounded-full text-[12px] font-bold tabular-nums",
                  i === 0 && "bg-warning/15 text-warning",
                  i === 1 && "bg-muted text-foreground",
                  i === 2 && "bg-warning/10 text-warning/80",
                  i >= medalRanks && "text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold text-foreground">{l.name}</span>
                {l.handle && <small className="text-[11px] text-muted-foreground">{l.handle}</small>}
              </span>
              <span className="text-right text-[13px] font-bold tabular-nums text-foreground">{l.score.toLocaleString("en-IN")}</span>
              <span className={cn("flex w-14 items-center justify-end gap-0.5 text-right text-[12px] font-semibold tabular-nums", l.trend >= 0 ? "text-success" : "text-destructive")}>
                {l.trend >= 0 ? <ChevronUpIcon size={11} /> : <ChevronDownIcon size={11} />}
                {l.trend >= 0 ? `+${l.trend}` : l.trend}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);
LeaderboardRankTable.displayName = "LeaderboardRankTable";

export { LeaderboardRankTable };

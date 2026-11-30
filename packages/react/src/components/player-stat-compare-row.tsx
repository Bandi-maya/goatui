"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface CompareStat {
  label: string;
  a: number;
  b: number;
}

const DEFAULT_STATS: CompareStat[] = [
  { label: "Goals", a: 11, b: 9 },
  { label: "Assists", a: 4, b: 7 },
  { label: "Shots on target", a: 28, b: 31 },
];

/** Head-to-head player stat comparison with opposing bars. */
export interface PlayerStatCompareRowProps extends React.HTMLAttributes<HTMLDivElement> {
  playerA?: string;
  playerB?: string;
  stats?: CompareStat[];
}

export const PlayerStatCompareRow = React.forwardRef<HTMLDivElement, PlayerStatCompareRowProps>(
  function PlayerStatCompareRow(
    { className, playerA = "Chhangte", playerB = "Chhetri", stats = DEFAULT_STATS, ...props },
    ref
  ) {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md border border-border bg-card p-3 sm:p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04),0_8px_24px_-12px_rgba(16,24,40,0.10)]",
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between text-sm font-medium text-foreground">
          <span>{playerA}</span>
          <span className="text-[10px] font-normal uppercase tracking-[0.06em] text-muted-foreground">vs</span>
          <span>{playerB}</span>
        </div>
        <div className="mt-3 space-y-3">
          {stats.map((s) => {
            const max = Math.max(s.a, s.b, 1);
            return (
              <div key={s.label}>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className={cn("font-semibold tabular-nums", s.a >= s.b ? "text-primary" : "text-foreground")}>{s.a}</span>
                  <span>{s.label}</span>
                  <span className={cn("font-semibold tabular-nums", s.b >= s.a ? "text-warning" : "text-foreground")}>{s.b}</span>
                </div>
                <div className="mt-1 flex gap-1">
                  <div className="flex h-1.5 flex-1 justify-end rounded-full bg-border">
                    <div
                      role="img"
                      aria-label={`${playerA} ${s.label}: ${s.a}`}
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${(s.a / max) * 100}%` }}
                    />
                  </div>
                  <div className="h-1.5 flex-1 rounded-full bg-border">
                    <div
                      role="img"
                      aria-label={`${playerB} ${s.label}: ${s.b}`}
                      className="h-full rounded-full bg-warning"
                      style={{ width: `${(s.b / max) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

export default PlayerStatCompareRow;

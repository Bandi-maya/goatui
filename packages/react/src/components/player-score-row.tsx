"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PlayerScoreRowProps extends Base {
  name: string;
  score: number;
  /** Quick add amounts, for example [1, 5, 10]. */
  quickAdd?: number[];
  onAdd?: (amount: number) => void;
  /** Rank, 1 for the leader. */
  rank?: number;
}

/** Player score row with quick add buttons. The rank is written as a number, not only a color. */
export const PlayerScoreRow = React.forwardRef<HTMLDivElement, PlayerScoreRowProps>(({ name, score, quickAdd = [1, 5, 10], onAdd, rank, className, label, ...props }, ref) => (
  <div ref={ref} className={cn("box-border flex w-full max-w-lg flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    {rank !== undefined && <span className="w-5 shrink-0 text-xs font-semibold tabular-nums text-muted-foreground">{rank}.</span>}
    <span className="min-w-[5rem] flex-1 truncate text-sm font-semibold text-foreground">{label ?? name}</span>
    <span className="w-12 shrink-0 text-right text-xl font-bold tabular-nums text-foreground" aria-label={`${name} score ${score}`}>{score}</span>
    {onAdd && <div className="flex shrink-0 gap-1.5">{quickAdd.map((a) => <button key={a} type="button" onClick={() => onAdd(a)} aria-label={`Add ${a} to ${name}`} className="h-8 min-w-[2.25rem] appearance-none rounded-full border border-border bg-card px-2 text-xs font-semibold tabular-nums text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">+{a}</button>)}</div>}
  </div>
));
PlayerScoreRow.displayName = "PlayerScoreRow";

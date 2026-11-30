"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface TieBreakNoticeRowProps extends Base {
  /** Players tied. */
  players: string[];
  /** Score they share. */
  score: number;
  /** Tie-break rule, one line. */
  rule?: string;
  onResolve?: () => void;
}

/** Notice that players are tied, with the tie-break rule. Read out as a status. */
export const TieBreakNoticeRow = React.forwardRef<HTMLDivElement, TieBreakNoticeRowProps>(({ players, score, rule, onResolve, className, label, ...props }, ref) => (
  <div ref={ref} role="status" className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
    <div className="w-0 min-w-0 flex-1"><p className="m-0 text-sm font-semibold text-foreground">{label ?? "Tie"}: {players.join(" and ")} on {score}</p>{rule && <p className="m-0 text-xs text-muted-foreground">{rule}</p>}</div>
    {onResolve && <button type="button" onClick={onResolve} className="h-8 shrink-0 appearance-none rounded-full border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-muted active:scale-95 motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Break tie</button>}
  </div>
));
TieBreakNoticeRow.displayName = "TieBreakNoticeRow";

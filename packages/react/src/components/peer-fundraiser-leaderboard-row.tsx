"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import type { LoaderBaseProps } from "../lib/loader-utils";

type Base = Omit<LoaderBaseProps, "children" | "onChange" | "title" | "onSelect">;

export interface PeerFundraiserLeaderboardRowProps extends Base {
  /** Place on the board, starting at 1. */
  rank: number;
  name: string;
  /** Amount raised text. */
  raised: string;
  /** Number of donors. */
  donors?: number;
}

/** Peer fundraiser leaderboard row with rank, raised and donors. */
export const PeerFundraiserLeaderboardRow = React.forwardRef<HTMLDivElement, PeerFundraiserLeaderboardRowProps>(({ rank, name, raised, donors, className, label, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("box-border flex w-full max-w-lg items-center gap-3 rounded-xl border border-border bg-card px-3 py-2.5", className)} {...props}>
      <span className="w-8 shrink-0 text-sm font-bold tabular-nums text-muted-foreground"><span className="sr-only">Rank </span>{rank}</span>
      <div className="w-0 min-w-0 flex-1">
        <p className="m-0 break-words text-sm font-semibold text-foreground">{label ?? name}</p>
        {donors !== undefined && <p className="m-0 text-xs tabular-nums text-muted-foreground">{donors} {donors === 1 ? "donor" : "donors"}</p>}
      </div>
      <span className="shrink-0 text-sm font-semibold tabular-nums text-foreground">{raised}</span>
    </div>
  );
});
PeerFundraiserLeaderboardRow.displayName = "PeerFundraiserLeaderboardRow";

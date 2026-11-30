"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { focusRing } from "../lib/game-utils";

export interface BracketTeam {
  name: string;
  seed?: number;
  score?: number;
}

export interface TournamentBracketNodeProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  round?: string;
  top: BracketTeam;
  bottom: BracketTeam;
  status?: "upcoming" | "live" | "final";
  /** When given, the node is a button. */
  onSelect?: () => void;
}

/** One match in a bracket. In a final the higher score is marked as advancing. */
const TournamentBracketNode = React.forwardRef<HTMLElement, TournamentBracketNodeProps>(({ round, top, bottom, status = "upcoming", onSelect, className, ...props }, ref) => {
  const adv = status === "final" && top.score !== undefined && bottom.score !== undefined && top.score !== bottom.score ? (top.score > bottom.score ? 0 : 1) : -1;
  const team = (t: BracketTeam, i: number) => (
    <div className={cn("flex items-center justify-between gap-2 px-3 py-2 text-sm", adv === i ? "font-bold" : adv >= 0 ? "text-muted-foreground" : "")}>
      <span className="min-w-0 truncate">{t.seed !== undefined ? <span className="mr-1 text-xs text-muted-foreground">{t.seed}</span> : null}{t.name}{adv === i ? <span className="ml-2 text-[11px] text-success">Advances</span> : null}</span>
      <span className="tabular-nums">{t.score ?? "–"}</span>
    </div>
  );
  const body = (
    <>
      <span className="flex justify-between px-3 pt-2 text-[11px] text-muted-foreground"><span>{round}</span><span className={cn("font-semibold", status === "live" && "text-destructive")}>{status === "live" ? "Live" : status === "final" ? "Final" : "Upcoming"}</span></span>
      {team(top, 0)}<div className="border-t border-border" />{team(bottom, 1)}
    </>
  );
  const cls = cn("block w-56 rounded-xl border border-border bg-card text-left text-card-foreground", className);
  return onSelect
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" onClick={onSelect} className={cn(cls, "transition-transform active:scale-[0.98]", focusRing)} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>
    : <div ref={ref as React.Ref<HTMLDivElement>} className={cls} {...(props as React.HTMLAttributes<HTMLDivElement>)}>{body}</div>;
});
TournamentBracketNode.displayName = "TournamentBracketNode";

export { TournamentBracketNode };

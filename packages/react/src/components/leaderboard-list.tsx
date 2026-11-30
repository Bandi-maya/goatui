"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "../lib/utils";
import { Initials } from "../lib/initials";

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  avatarSrc?: string;
}

export interface LeaderboardListProps extends React.HTMLAttributes<HTMLOListElement> {
  entries: readonly LeaderboardEntry[];
  /** Id of the viewer's own row, which is highlighted. */
  youId?: string;
  /** Unit shown after the score. */
  unit?: string;
  /** Show only the top N rows. The viewer's row is kept below if cut off. */
  limit?: number;
}

/** Ranked scores. Rows sort by score and glide to their new place when scores change. */
const LeaderboardList = React.forwardRef<HTMLOListElement, LeaderboardListProps>(({ entries, youId, unit = "pts", limit, className, ...props }, ref) => {
  const reduce = useReducedMotion();
  const sorted = [...entries].sort((a, b) => b.score - a.score);
  const max = sorted[0]?.score || 1;
  const rows = sorted.map((e, i) => ({ ...e, rank: i + 1 }));
  const top = limit ? rows.slice(0, limit) : rows;
  const you = youId ? rows.find((r) => r.id === youId) : undefined;
  const shown = you && !top.includes(you) ? [...top, you] : top;
  return (
    <ol ref={ref} className={cn("flex flex-col gap-1.5", className)} {...props}>
      {shown.map((r) => (
        <motion.li key={r.id} layout={!reduce} transition={{ type: "spring", stiffness: 420, damping: 36 }} aria-label={`Rank ${r.rank}, ${r.name}, ${r.score} ${unit}`} className={cn("relative flex min-h-12 items-center gap-3 overflow-hidden rounded-md border px-3 py-2", r.id === youId ? "border-primary bg-muted" : "border-border bg-card")}>
          <span aria-hidden className="absolute inset-y-0 left-0 bg-muted/70" style={{ width: `${(r.score / max) * 100}%`, zIndex: 0 }} />
          <span className={cn("relative z-10 w-6 text-center text-sm font-semibold tabular-nums", r.rank <= 3 ? "text-foreground" : "text-muted-foreground")}>{r.rank}</span>
          <span className="relative z-10"><Initials name={r.name} src={r.avatarSrc} size={32} className="bg-background" /></span>
          <span className="relative z-10 min-w-0 flex-1 truncate text-sm font-medium text-foreground">{r.name}{r.id === youId && <span className="ml-2 text-xs font-normal text-muted-foreground">you</span>}</span>
          <span className="relative z-10 shrink-0 text-sm tabular-nums text-foreground">{r.score.toLocaleString()} <span className="text-xs text-muted-foreground">{unit}</span></span>
        </motion.li>
      ))}
    </ol>
  );
});
LeaderboardList.displayName = "LeaderboardList";

export { LeaderboardList };
